import { Router, Request, Response } from 'express';
import { nemotronService, GradeTier, TargetModelRole } from './nemotronService';
import { validateStudentInput } from './safetyFilter';
import { aiRateLimiter } from './rateLimiter';
import { runComprehensiveAudit } from './evalSuite';
import { ttsService } from './ttsService';

export const aiRouter = Router();

// GET /api/ai/health - Check connection & model status
aiRouter.get('/health', async (req: Request, res: Response) => {
  try {
    const customKey =
      (req.headers['x-openrouter-api-key'] as string) ||
      (req.headers['x-nvidia-api-key'] as string) ||
      undefined;
    const health = await nemotronService.getHealthStatus(customKey);
    res.json({ success: true, ...health });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/ai/evaluate - Run comparative evaluation benchmark between Primary (Lightning) and Secondary (Ultra)
aiRouter.all('/evaluate', async (req: Request, res: Response) => {
  try {
    const customKey =
      (req.headers['x-openrouter-api-key'] as string) ||
      (req.headers['x-nvidia-api-key'] as string) ||
      req.body?.apiKey ||
      req.body?.customApiKey ||
      undefined;
    const report = await runComprehensiveAudit(customKey);
    res.json({ success: true, report });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/ai/suggestions - Get grade-level and subject tailored quick starters
aiRouter.get('/suggestions', (req: Request, res: Response) => {
  const gradeLevel = (req.query.gradeLevel as GradeTier) || 'primary';
  const subject = (req.query.subject as string) || 'General';

  const subjectMap: Record<string, Record<GradeTier, string[]>> = {
    Math: {
      'pre-primary': [
        '🎈 Can you count 5 colorful balloons with me?',
        '🍕 If I have 1 apple and you have 1 apple, how many do we have?',
        '⭐ What shape looks like a pizza slice? A triangle!',
        '🦁 Can you show me the number 3 with your fingers?',
      ],
      kindergarten: [
        '🎈 Can you count 5 colorful balloons with me?',
        '🍕 If I have 1 apple and you have 1 apple, how many do we have?',
        '⭐ What shape looks like a pizza slice? A triangle!',
        '🦁 Can you show me the number 3 with your fingers?',
      ],
      primary: [
        '🍕 How do fractions work with pizza slices?',
        '🪙 If I have 3 quarters, how many cents is that?',
        '📐 What is the perimeter of a rectangle with sides 4 and 6?',
        '🎯 Can you guide me through 15 ÷ 3 step by step?',
      ],
      'middle-school': [
        '📐 What is the Pythagorean Theorem and why does a² + b² = c²?',
        '🔢 Can you guide me through solving 2x + 7 = 19 without giving the answer?',
        '📊 How do negative numbers work when multiplying (-3) × (-4)?',
        '🎲 What is the probability of rolling an even number on a 6-sided die?',
      ],
      'high-school': [
        '📈 Help me understand the Chain Rule for composite derivatives',
        '📐 How do trigonometric identities relate to unit circle coordinates?',
        '∫ Can you guide me through integration by parts: ∫u dv = uv - ∫v du?',
        '🔢 How do eigenvalues and eigenvectors describe matrix transformations?',
      ],
    },
    Science: {
      'pre-primary': [
        '🌱 What do little plant seeds need to grow big and green?',
        '🐻 Why do polar bears have thick fur in winter?',
        '🌈 Where do the pretty colors in a rainbow come from?',
        '🦋 How does a tiny caterpillar become a butterfly?',
      ],
      kindergarten: [
        '🌱 What do little plant seeds need to grow big and green?',
        '🐻 Why do polar bears have thick fur in winter?',
        '🌈 Where do the pretty colors in a rainbow come from?',
        '🦋 How does a tiny caterpillar become a butterfly?',
      ],
      primary: [
        '🌋 Why do volcanoes erupt with hot lava?',
        '🚀 How does gravity keep us on the ground without floating away?',
        '💧 How do water droplets turn into fluffy clouds?',
        '🌿 Why are plant leaves green instead of blue?',
      ],
      'middle-school': [
        '🪐 Why do planets orbit the Sun in ellipses instead of perfect circles?',
        '🔬 What is the difference between plant cells and animal cells?',
        '⚡ How do electric charges flow in series vs parallel circuits?',
        '🌊 How do tectonic plates cause earthquakes and mountain ranges?',
      ],
      'high-school': [
        '🧬 Contrast light-dependent reactions with the Calvin cycle in photosynthesis',
        '⚡ Explain electromagnetic induction and Lenz’s Law with conservation of energy',
        '🧪 How does Le Chatelier’s principle predict chemical equilibrium shifts?',
        '🔬 How does CRISPR-Cas9 endonuclease recognize and cleave target DNA?',
      ],
    },
    Reading: {
      'pre-primary': [
        "🦁 What sound does the letter M make when we eat yummy food?",
        '🐱 Can you find words that rhyme with "cat" and "hat"?',
        '🌟 How many sounds are in the word "D-O-G"?',
        '📚 Tell me a gentle story about a friendly little bear!',
      ],
      kindergarten: [
        "🦁 What sound does the letter M make when we eat yummy food?",
        '🐱 Can you find words that rhyme with "cat" and "hat"?',
        '🌟 How many sounds are in the word "D-O-G"?',
        '📚 Tell me a gentle story about a friendly little bear!',
      ],
      primary: [
        '📚 How can I tell the main idea of a story apart from small details?',
        '🎭 What makes a character round vs flat in a story?',
        '💡 Can you give me a vocabulary clue for the word "mysterious"?',
        '✍️ What are 3 exciting ways to start an adventure story?',
      ],
      'middle-school': [
        '📖 How does an author use foreshadowing to build dramatic tension?',
        '🔍 What is the difference between a theme and a plot summary?',
        '⚖️ Analyze the persuasive techniques of ethos, pathos, and logos',
        '🌊 How do metaphors enhance descriptive poetry?',
      ],
      'high-school': [
        '📖 Analyze Hamlet’s tragic flaw and philosophical soliloquies',
        '🏛️ How does the Great Gatsby critique the American Dream?',
        '📜 Explain the structural differences between Petrarchan and Shakespearean sonnets',
        '⚖️ Evaluate narrative unreliability in modernist literature',
      ],
    },
    Coding: {
      'pre-primary': [
        '🤖 How do we tell our friendly robot to walk forward 2 steps?',
        '⭐ What is an algorithm? Is it like a recipe for baking cookies?',
        '🔁 Can we make a repeating pattern with red and blue blocks?',
        '🎮 What happens when a robot hits a wall in a maze?',
      ],
      kindergarten: [
        '🤖 How do we tell our friendly robot to walk forward 2 steps?',
        '⭐ What is an algorithm? Is it like a recipe for baking cookies?',
        '🔁 Can we make a repeating pattern with red and blue blocks?',
        '🎮 What happens when a robot hits a wall in a maze?',
      ],
      primary: [
        '💻 How do loops save us from writing the same code over and over?',
        '🐛 What is a "bug" in code and how do programmers fix it?',
        '🕹️ How do IF/ELSE statements let a video game make decisions?',
        '🤖 Help me program a sequence to water a flower!',
      ],
      'middle-school': [
        '💻 How do for-loops and while-loops differ in Python?',
        '📦 What is a variable, and how do functions take inputs?',
        '🔍 How does linear search find an item in a list?',
        '🌐 What are HTML and CSS used for when building websites?',
      ],
      'high-school': [
        '⚡ Why is Binary Search O(log n) while Linear Search is O(n)?',
        '🌳 Explain the time complexity differences between arrays and hash maps',
        '🔄 Guide me through recursive vs iterative Fibonacci algorithms',
        '🛡️ How does public-key cryptography encrypt messages securely?',
      ],
    },
    History: {
      'pre-primary': [
        '🏰 Tell me a fun story about castles and knights from long ago!',
        '🦖 How long ago did dinosaurs walk on our Earth?',
        '📜 Why do people celebrate birthdays every year?',
        '🗺️ What is a treasure map and how do explorers use it?',
      ],
      kindergarten: [
        '🏰 Tell me a fun story about castles and knights from long ago!',
        '🦖 How long ago did dinosaurs walk on our Earth?',
        '📜 Why do people celebrate birthdays every year?',
        '🗺️ What is a treasure map and how do explorers use it?',
      ],
      primary: [
        '🏛️ What was daily life like for children in Ancient Egypt?',
        '⛵ Who were the early explorers who sailed across the oceans?',
        '🗽 Why is the Statue of Liberty an important symbol of freedom?',
        '🚂 How did steam locomotives change travel around the world?',
      ],
      'middle-school': [
        '⚖️ Why was "No taxation without representation" the colonial rallying cry?',
        '📜 What was the Magna Carta and why does it matter to modern laws?',
        '⚔️ What factors led to the fall of the Western Roman Empire?',
        '🌍 How did the Silk Road connect Asian and European cultures?',
      ],
      'high-school': [
        '🌍 Analyze the systemic causes of World War I (M-A-I-N alliance system)',
        '⚖️ Compare the French Revolution and American Revolution ideals',
        '🏭 Evaluate the socio-economic impacts of the Industrial Revolution',
        '📜 How did the Cold War policy of containment shape foreign diplomacy?',
      ],
    },
  };

  const generalSuggestions: Record<GradeTier, string[]> = {
    'pre-primary': [
      '🦁 What sound does a lion make?',
      '🌈 Can you make a silly rhyme for cat?',
      '⭐ Tell me a story about space stars!',
      '🍎 What color is an apple?',
    ],
    kindergarten: [
      '🦁 What sound does a lion make?',
      '🌈 Can you make a silly rhyme for cat?',
      '⭐ Tell me a story about space stars!',
      '🍎 What color is an apple?',
    ],
    primary: [
      '🍕 How do fractions work with pizza slices?',
      '🌋 Why do volcanoes erupt?',
      '🚀 How do rockets escape Earth gravity?',
      '📚 How do I write a creative adventure ending?',
    ],
    'middle-school': [
      '📐 What is the Pythagorean Theorem and why does it work?',
      '🔬 Explain the difference between mitosis and meiosis',
      '⚖️ Why did the American Revolution start?',
      '💻 How do loops work in Python programming?',
    ],
    'high-school': [
      '📈 Help me understand the Chain Rule in Calculus',
      '⚡ Explain electromagnetic induction (Faraday’s Law)',
      '📖 Analyze the tragic flaw of Hamlet in Shakespeare',
      '🧬 How does CRISPR gene editing modify DNA sequences?',
    ],
  };

  const selectedTier = (gradeLevel === 'kindergarten' ? 'pre-primary' : gradeLevel) as GradeTier;
  const list = subjectMap[subject]?.[selectedTier] || generalSuggestions[selectedTier] || generalSuggestions.primary;

  res.json({
    success: true,
    gradeLevel,
    subject,
    suggestions: list,
  });
});

// POST /api/ai/quiz - Generate and deterministically validate an educational quiz
aiRouter.post('/quiz', aiRateLimiter, async (req: Request, res: Response) => {
  try {
    const {
      topic = 'Water Cycle',
      gradeLevel = 'middle-school',
      subject = 'Science',
      numQuestions = 2,
      targetModel = 'primary',
    } = req.body;

    const customKey =
      (req.headers['x-openrouter-api-key'] as string) ||
      (req.headers['x-nvidia-api-key'] as string) ||
      undefined;

    const quiz = await nemotronService.generateValidatedQuiz({
      topic,
      gradeLevel: gradeLevel as GradeTier,
      subject,
      numQuestions,
      targetModel: targetModel as TargetModelRole,
      customApiKey: customKey,
    });

    res.json({
      success: true,
      quiz,
    });
  } catch (err: any) {
    console.error('[Quiz Route Error]:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to generate quiz',
      message: err.message,
    });
  }
});

// POST /api/ai/chat - Send message to NVIDIA Nemotron tutor (defaults strictly to Primary Model)
aiRouter.post('/chat', aiRateLimiter, async (req: Request, res: Response) => {
  try {
    const {
      message,
      history,
      gradeLevel = 'primary',
      subject,
      studentName,
      studentId,
      targetModel = 'primary',
      languagePreference = 'hinglish',
      boardCode,
      academicStream,
      chapterTitle,
      lessonTitle,
      learningObjectives,
      masteryScore,
      teachingMode,
    } = req.body;

    const customKey =
      (req.headers['x-openrouter-api-key'] as string) ||
      (req.headers['x-nvidia-api-key'] as string) ||
      undefined;

    // 1. Safety & validation check
    const safetyCheck = validateStudentInput(message);
    if (!safetyCheck.safe) {
      res.status(400).json({
        success: false,
        error: 'Safety warning',
        message: safetyCheck.reason,
      });
      return;
    }

    // 2. Validate and sanitize school context & identity parameters
    const validGradeTiers: GradeTier[] = ['pre-primary', 'kindergarten', 'primary', 'middle-school', 'high-school'];
    const sanitizedGradeLevel = String(gradeLevel || 'primary').slice(0, 30);

    const sanitizedStudentName =
      typeof studentName === 'string' && studentName.trim().length > 0
        ? studentName.trim().slice(0, 50)
        : 'Learner';

    const sanitizedSubject =
      typeof subject === 'string' && subject.trim().length > 0
        ? subject.trim().slice(0, 40)
        : undefined;

    const validLanguages = ['hinglish', 'english', 'hindi'];
    const sanitizedLanguage = validLanguages.includes(languagePreference)
      ? (languagePreference as 'hinglish' | 'english' | 'hindi')
      : 'hinglish';

    const sanitizedBoardCode = typeof boardCode === 'string' ? boardCode.slice(0, 20) : undefined;
    const sanitizedStream = typeof academicStream === 'string' ? academicStream.slice(0, 20) : undefined;
    const sanitizedChapter = typeof chapterTitle === 'string' ? chapterTitle.slice(0, 100) : undefined;
    const sanitizedLesson = typeof lessonTitle === 'string' ? lessonTitle.slice(0, 100) : undefined;
    const sanitizedObjectives = Array.isArray(learningObjectives)
      ? learningObjectives.map((o) => String(o).slice(0, 150)).slice(0, 5)
      : undefined;
    const sanitizedMastery = typeof masteryScore === 'number' && !isNaN(masteryScore)
      ? Math.max(0, Math.min(100, Math.round(masteryScore)))
      : undefined;
    const validModes = ['explain', 'hint', 'deep_dive', 'practice'];
    const sanitizedMode = validModes.includes(teachingMode) ? teachingMode : undefined;

    // Sanitize conversation history: ensure role is user or assistant and content is non-empty string
    const sanitizedHistory = Array.isArray(history)
      ? history
          .filter((h: any) => h && (h.role === 'user' || h.role === 'assistant') && typeof h.content === 'string')
          .slice(-6)
          .map((h: any) => ({
            role: h.role as 'user' | 'assistant',
            content: h.content.trim().slice(0, 1500),
          }))
      : [];

    // 3. Call NVIDIA Nemotron Service
    const result = await nemotronService.chat({
      message: safetyCheck.sanitizedMessage || message,
      history: sanitizedHistory,
      gradeLevel: sanitizedGradeLevel,
      subject: sanitizedSubject,
      studentName: sanitizedStudentName,
      targetModel: targetModel as TargetModelRole,
      customApiKey: customKey,
      languagePreference: sanitizedLanguage,
      boardCode: sanitizedBoardCode,
      academicStream: sanitizedStream,
      chapterTitle: sanitizedChapter,
      lessonTitle: sanitizedLesson,
      learningObjectives: sanitizedObjectives,
      masteryScore: sanitizedMastery,
      teachingMode: sanitizedMode,
    });

    res.json({
      success: true,
      ...result,
      studentContext: {
        studentId: typeof studentId === 'string' ? studentId.slice(0, 50) : undefined,
        studentName: sanitizedStudentName,
        gradeLevel: sanitizedGradeLevel,
        subject: sanitizedSubject || 'General',
        languagePreference: sanitizedLanguage,
        boardCode: sanitizedBoardCode,
        academicStream: sanitizedStream,
      },
    });
  } catch (err: any) {
    console.error('[AI Chat Route Error]:', err.message);
    res.status(500).json({
      success: false,
      error: 'AI Tutor Service Unavailable',
      message: err.message || 'Something went wrong communicating with the NVIDIA Nemotron agent.',
    });
  }
});

// GET /api/ai/tts/status - Check Indian English Neural TTS status and availability
aiRouter.get('/tts/status', async (_req: Request, res: Response) => {
  try {
    const status = await ttsService.getStatus();
    res.json({ success: true, ...status });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      available: false,
      error: err.message,
      fallback: 'browser-web-speech',
    });
  }
});

// POST /api/ai/tts/synthesize - Synthesize speech using self-hosted neural engine
aiRouter.post('/tts/synthesize', async (req: Request, res: Response) => {
  try {
    const { text, speed, language, profile, clause_pause_ms, sentence_pause_ms, idea_pause_ms, question_pause_ms } = req.body || {};
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      res.status(400).json({ success: false, error: 'Text string is required for speech synthesis' });
      return;
    }

    if (text.length > 3000) {
      res.status(400).json({ success: false, error: 'Text exceeds maximum length of 3000 characters' });
      return;
    }

    const result = await ttsService.synthesize({
      text: text.trim(),
      speed: typeof speed === 'number' ? speed : 1.0,
      language: typeof language === 'string' ? language : 'hinglish',
      profile: typeof profile === 'string' ? profile : 'profile-e',
      clause_pause_ms: typeof clause_pause_ms === 'number' ? clause_pause_ms : undefined,
      sentence_pause_ms: typeof sentence_pause_ms === 'number' ? sentence_pause_ms : undefined,
      idea_pause_ms: typeof idea_pause_ms === 'number' ? idea_pause_ms : undefined,
      question_pause_ms: typeof question_pause_ms === 'number' ? question_pause_ms : undefined,
    });

    if (!result) {
      res.status(503).json({
        success: false,
        fallback: true,
        error: 'Local neural TTS microservice is offline on port 5002. Fallback to Browser Web Speech API.',
      });
      return;
    }

    res.setHeader('Content-Type', result.contentType);
    res.setHeader('Content-Length', result.buffer.length);
    res.send(result.buffer);
  } catch (err: any) {
    res.status(500).json({
      success: false,
      fallback: true,
      error: err.message || 'Failed to synthesize neural audio',
    });
  }
});

