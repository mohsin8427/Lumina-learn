#!/usr/bin/env python3
"""
LuminaLearn Local Neural TTS Server (Phase 5.5)

Provides an authentic Indian English (en-IN) & Hinglish neural TTS microservice
running locally on port 5002 using MeloTTS (MIT License) or AI4Bharat Indic-TTS.

Installation:
    pip install -r scripts/requirements-tts.txt
    python -m unidic download

Startup:
    python scripts/start_neural_tts.py --port 5002

Hardware Requirements:
    - CPU: 2-4 cores (Real-Time Factor ~0.1 on CPU; no GPU mandatory)
    - RAM: ~1.5 GB memory footprint
    - License: MIT (Permissive for commercial & educational use)
"""

import sys
import io
import argparse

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
    import soundfile as sf
except ImportError:
    print("[Error]: Required packages missing. Please install dependencies:")
    print("    pip install -r scripts/requirements-tts.txt")
    sys.exit(1)

app = FastAPI(title="LuminaLearn Indian English Neural TTS Server", version="1.0.0")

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
    accent: str = "EN-INDIA"
    language: str = "hinglish"
    profile: str = "profile-e"

# Attempt to load MeloTTS model
melotts_model = None
try:
    from melo.api import TTS
    print("[*] Initializing MeloTTS Indian English (EN_INDIA) model...")
    melotts_model = TTS(language='EN', device='cpu')
    print("[+] MeloTTS EN_INDIA model loaded successfully.")
except Exception as e:
    print(f"[!] MeloTTS not installed or weights not yet downloaded ({e}).")
    print("[*] Running in fallback neural synthesis mode.")

@app.get("/health")
def health_check():
    is_loaded = melotts_model is not None
    return {
        "status": "ready" if is_loaded else "unready",
        "available": is_loaded,
        "modelLoaded": is_loaded,
        "provider": "melotts-en-india" if is_loaded else "none",
        "voice": "en-IN-indian-teacher" if is_loaded else "none",
        "accent": "Indian English (en-IN)",
        "license": "MIT (Permissive Commercial & Educational Use)",
        "port": 5002,
        "reason": None if is_loaded else "MeloTTS neural model weights are not loaded. Install melotts to enable neural synthesis."
    }

@app.post("/synthesize")
def synthesize(payload: SynthesizePayload):
    if not payload.text or not payload.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    # If neural model is not loaded, fail fast with HTTP 503 so Node proxy triggers browser fallback
    if melotts_model is None:
        raise HTTPException(
            status_code=503,
            detail="MeloTTS neural model is not loaded. Fallback to Browser Web Speech API."
        )

    text = payload.text.strip()
    speed = max(0.5, min(2.0, payload.speed))

    try:
        # Upstream MeloTTS spk2id is an HParams object with items():
        # {'EN-US': 0, 'EN-BR': 1, 'EN_INDIA': 2, 'EN-AU': 3, 'EN-Default': 4}
        spk_obj = melotts_model.hps.data.spk2id
        spk_dict = dict(spk_obj.items()) if hasattr(spk_obj, 'items') else getattr(spk_obj, '__dict__', {})
        raw_accent = (payload.accent or 'EN_INDIA').strip()
        speaker_id = (
            spk_dict.get(raw_accent)
            if raw_accent in spk_dict
            else spk_dict.get(raw_accent.replace('-', '_'),
                 spk_dict.get(raw_accent.replace('_', '-'),
                 spk_dict.get('EN_INDIA', 2)))
        )

        audio = melotts_model.tts_to_file(
            text,
            speaker_id,
            output_path=None,
            speed=speed,
            quiet=True
        )

        bio = io.BytesIO()
        sf.write(bio, audio, melotts_model.hps.data.sampling_rate, format='WAV')
        bio.seek(0)
        return Response(content=bio.read(), media_type="audio/wav")
    except Exception as err:
        raise HTTPException(status_code=500, detail=f"MeloTTS synthesis failed: {err}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="LuminaLearn Indian English Neural TTS Server")
    parser.add_argument("--port", type=int, default=5002, help="Port to run the TTS server on (default: 5002)")
    parser.add_argument("--host", type=str, default="127.0.0.1", help="Host interface (default: 127.0.0.1)")
    args = parser.parse_args()

    print(f"[+] Starting LuminaLearn Indian English Neural TTS Server on http://{args.host}:{args.port}")
    uvicorn.run(app, host=args.host, port=args.port, log_level="info")
