#!/usr/bin/env python3
"""
LuminaLearn IndicTTS (Pocket-TTS) Neural TTS Microservice

High-quality Indian English voice microservice based on Kyutai Pocket-TTS
fine-tuned on SPRING Lab (IIT Madras) IndicTTS English corpus.
Model: prasadvittaldev/pocket-tts-indian-english-male-indictts (MIT License)

Runs locally on port 5003 (or custom port).
Hardware Requirements:
    - Pure CPU real-time inference (3.5x - 5.8x real-time factor)
    - Lightweight ~86-200MB footprint
    - License: MIT
"""

import sys
import io
import re
import os
import argparse
import urllib.request
import numpy as np
import soundfile as sf

# Reconfigure stdout/stderr for safe Windows cp1252 environments
if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
        sys.stderr.reconfigure(encoding='utf-8', errors='replace')
    except Exception:
        pass

try:
    from fastapi import FastAPI, HTTPException, Response
    from fastapi.middleware.cors import CORSMiddleware
    from pydantic import BaseModel
    import uvicorn
    from pocket_tts import TTSModel
except ImportError:
    print("[Error]: Required packages missing. Please run with the pocket_tts environment:")
    print("    scratch\\pocket_tts_venv\\Scripts\\python.exe scripts/start_indictts.py")
    sys.exit(1)

app = FastAPI(title="LuminaLearn IndicTTS Neural Voice Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SynthesizePayload(BaseModel):
    text: str
    speed: float = 1.0
    accent: str = "EN_INDIA"
    language: str = "hinglish"
    profile: str = "profile-e"
    clause_pause_ms: int = 160       # Version C: Pause after commas, colons, semicolons (160ms)
    sentence_pause_ms: int = 380     # Version C: Pause after standard statements (380ms)
    idea_pause_ms: int = 520         # Version C: Pause between distinct teaching concepts / exclamations (520ms)
    question_pause_ms: int = 440     # Version C: Pause after questions (440ms)

# Path to cached voice prompt
current_dir = os.path.dirname(os.path.abspath(__file__))
scratch_dir = os.path.join(os.path.dirname(current_dir), "scratch")
voice_prompt_path = os.path.join(scratch_dir, "voice_prompt.wav")

indictts_model = None
indictts_state = None

def init_model():
    global indictts_model, indictts_state
    if indictts_model is not None:
        return True

    print("[*] Initializing IndicTTS (Pocket-TTS Indian English) model...")
    os.makedirs(scratch_dir, exist_ok=True)
    if not os.path.exists(voice_prompt_path):
        print("[*] Downloading voice_prompt.wav reference audio...")
        url = "https://huggingface.co/prasadvittaldev/pocket-tts-indian-english-male-indictts/resolve/main/voice_prompt.wav"
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req) as resp, open(voice_prompt_path, "wb") as f:
            f.write(resp.read())
        print("[+] Reference voice prompt downloaded.")

    config_uri = "hf://prasadvittaldev/pocket-tts-indian-english-male-indictts/config.yaml"
    indictts_model = TTSModel.load_model(config=config_uri)
    indictts_model.to("cpu")
    # Temperature 0.28 delivers stable prosody without slurring
    indictts_model.temp = 0.28
    indictts_state = indictts_model.get_state_for_audio_prompt(voice_prompt_path)
    print("[+] IndicTTS Indian English model loaded successfully on CPU.")
    return True

try:
    init_model()
except Exception as e:
    print(f"[!] IndicTTS initialization failed: {e}")
    print("[*] Service will run in unready state.")

class AudioSegment:
    def __init__(self, text: str, pause_ms: int):
        self.text = text
        self.pause_ms = pause_ms

def split_text_into_teaching_chunks(
    text: str,
    clause_pause_ms: int = 160,
    sentence_pause_ms: int = 380,
    idea_pause_ms: int = 520,
    question_pause_ms: int = 440
) -> list[AudioSegment]:
    """
    Splits teaching text into natural prosody segments.
    Preserves abbreviations, decimals, fractions, and math formulas.
    Inserts calibrated pauses between clauses, sentences, and pedagogical ideas.
    """
    cleaned = text.strip()
    # Normalize LuminaLearn brand name for clean tokenization
    cleaned = re.sub(r'\bLuminaLearn\b', 'Lumina Learn', cleaned)

    # 1. Protect abbreviations with periods and decimals
    protected = cleaned
    abbr_map = [
        (r'\be\.g\.', 'for example'),
        (r'\bi\.e\.', 'that is'),
        (r'\betc\.', 'etcetera'),
        (r'\bvs\.', 'versus'),
        (r'\bDr\.', 'Doctor'),
        (r'\bProf\.', 'Professor'),
        (r'\bFig\.\s*(\d+)', r'Figure \1'),
        (r'\bNo\.\s*(\d+)', r'Number \1'),
        (r'(\d+)\.(\d+)', r'\1_POINT_\2'),
    ]
    for pat, rep in abbr_map:
        protected = re.sub(pat, rep, protected, flags=re.IGNORECASE)

    # 2. Extract sentences ending in [.!?]
    raw_sentence_matches = re.findall(r'([^.!?]+(?:[.!?]+|$))', protected.strip())
    raw_sentences = []
    for match in raw_sentence_matches:
        s = match.strip()
        if not s:
            continue
        # Restore decimal points
        s = re.sub(r'(\d+)_POINT_(\d+)', r'\1.\2', s)
        punct = '.'
        if s.endswith('?'):
            punct = '?'
        elif s.endswith('!'):
            punct = '!'
        elif s.endswith('.'):
            punct = '.'
        raw_sentences.append((s, punct))

    segments: list[AudioSegment] = []
    for idx, (sent, punct) in enumerate(raw_sentences):
        is_question = punct == '?'
        is_exclamation = punct == '!'
        has_next_question = (idx < len(raw_sentences) - 1 and '?' in raw_sentences[idx+1][0])

        if is_question:
            sent_pause = question_pause_ms
        elif is_exclamation or has_next_question:
            sent_pause = idea_pause_ms
        else:
            sent_pause = sentence_pause_ms

        if len(sent) <= 120:
            segments.append(AudioSegment(sent, sent_pause))
        else:
            # Split longer sentences on clause boundaries (commas, semicolons, em-dashes)
            # Avoid splitting on hyphenated words like one-fourth or fractions
            clause_parts = re.split(r'(?<=[,;])\s+|(?<=\s[-—–]\s)', sent)
            curr = ""
            for c_idx, cl in enumerate(clause_parts):
                cl = cl.strip()
                if not cl:
                    continue
                if len(curr) + len(cl) + 1 <= 120:
                    curr = f"{curr} {cl}".strip()
                else:
                    if curr:
                        segments.append(AudioSegment(curr, clause_pause_ms))
                    curr = cl
            if curr:
                segments.append(AudioSegment(curr, sent_pause))

    # Merge isolated short interjections (<15 chars) to prevent empty-context truncation
    merged_segments: list[AudioSegment] = []
    for seg in segments:
        if merged_segments and len(merged_segments[-1].text) < 15 and not merged_segments[-1].text.endswith('.'):
            prev = merged_segments.pop()
            merged_segments.append(AudioSegment(f"{prev.text} {seg.text}", seg.pause_ms))
        else:
            merged_segments.append(seg)

    return merged_segments if merged_segments else [AudioSegment(text, sentence_pause_ms)]

@app.get("/health")
def health_check():
    is_loaded = indictts_model is not None and indictts_state is not None
    return {
        "status": "ready" if is_loaded else "unready",
        "available": is_loaded,
        "modelLoaded": is_loaded,
        "provider": "ai4bharat-indic-tts",
        "voice": "en-IN-male-indictts",
        "accent": "Indian English (en-IN - IndicTTS)",
        "license": "MIT (IIT Madras / Kyutai Pocket-TTS)",
        "modelDetails": "IndicTTS Indian English Male (Pocket-TTS Distilled 6L)",
        "port": 5003,
        "features": {
            "phraseSegmentation": True,
            "hierarchicalPauses": True,
            "configurablePauses": True,
            "eosConsonantRelease": True,
            "configuration": "Version C (Teacher-Style Prosody)",
            "temperature": 0.28,
            "framesAfterEos": 2,
            "defaultPauses": {
                "clause_pause_ms": 160,
                "sentence_pause_ms": 380,
                "idea_pause_ms": 520,
                "question_pause_ms": 440
            }
        },
        "reason": None if is_loaded else "IndicTTS model weights not loaded."
    }

@app.post("/synthesize")
def synthesize(payload: SynthesizePayload):
    if not payload.text or not payload.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    if indictts_model is None or indictts_state is None:
        raise HTTPException(
            status_code=503,
            detail="IndicTTS model is not loaded. Fallback to secondary neural or browser voice."
        )

    text = payload.text.strip()
    try:
        segments = split_text_into_teaching_chunks(
            text,
            clause_pause_ms=payload.clause_pause_ms,
            sentence_pause_ms=payload.sentence_pause_ms,
            idea_pause_ms=payload.idea_pause_ms,
            question_pause_ms=payload.question_pause_ms
        )
        audio_segments = []

        for seg in segments:
            if not seg.text.strip():
                continue
            stream_chunks = list(indictts_model.generate_audio_stream(
                model_state=indictts_state,
                text_to_generate=seg.text.strip(),
                frames_after_eos=2,
                copy_state=True
            ))
            if stream_chunks:
                segment_audio = np.concatenate([np.asarray(c).reshape(-1) for c in stream_chunks])
                audio_segments.append(segment_audio)
                pause_samples = int(24000 * (seg.pause_ms / 1000.0))
                if pause_samples > 0:
                    audio_segments.append(np.zeros(pause_samples, dtype=np.float32))

        if not audio_segments:
            raise HTTPException(status_code=500, detail="No audio generated from input text")

        # Concatenate full speech (omitting trailing silence)
        combined_audio = np.concatenate(audio_segments[:-1] if len(audio_segments) > 1 else audio_segments)

        bio = io.BytesIO()
        sf.write(bio, combined_audio, 24000, format='WAV')
        bio.seek(0)
        return Response(content=bio.read(), media_type="audio/wav")

    except Exception as err:
        raise HTTPException(status_code=500, detail=f"IndicTTS synthesis failed: {err}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="LuminaLearn IndicTTS Neural Voice Microservice")
    parser.add_argument("--port", type=int, default=5003, help="Port to run the TTS server on (default: 5003)")
    parser.add_argument("--host", type=str, default="127.0.0.1", help="Host interface (default: 127.0.0.1)")
    args = parser.parse_args()

    print(f"[+] Starting LuminaLearn IndicTTS Voice Server on http://{args.host}:{args.port}")
    uvicorn.run(app, host=args.host, port=args.port, log_level="info")
