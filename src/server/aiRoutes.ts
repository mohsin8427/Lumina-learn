import { Router, Request, Response } from 'express';
import { nemotronService, GradeTier, TargetModelRole } from './nemotronService';
import { validateStudentInput } from './safetyFilter';
import { aiRateLimiter } from './rateLimiter';
import { runEvaluationSuite } from './evalSuite';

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
aiRouter.get('/evaluate', async (req: Request, res: Response) => {
  try {
    const customKey =
      (req.headers['x-openrouter-api-key'] as string) ||
      (req.headers['x-nvidia-api-key'] as string) ||
      undefined;
    const report = await runEvaluationSuite(customKey);
    res.json({ success: true, report });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/ai/suggestions - Get grade-level quick starters
aiRouter.get('/suggestions', (req: Request, res: Response) => {
  const gradeLevel = (req.query.gradeLevel as GradeTier) || 'primary';

  const suggestions: Record<GradeTier, string[]> = {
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

  res.json({
    success: true,
    gradeLevel,
    suggestions: suggestions[gradeLevel] || suggestions.primary,
  });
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
      targetModel = 'primary',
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

    // 2. Call NVIDIA Nemotron Service
    const result = await nemotronService.chat({
      message: safetyCheck.sanitizedMessage || message,
      history,
      gradeLevel: gradeLevel as GradeTier,
      subject,
      studentName,
      targetModel: targetModel as TargetModelRole,
      customApiKey: customKey,
    });

    res.json({
      success: true,
      ...result,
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
