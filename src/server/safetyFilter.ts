export interface SafetyCheckResult {
  safe: boolean;
  reason?: string;
  sanitizedMessage?: string;
  flaggedType?: 'pii_leak' | 'pii_solicitation' | 'sensitive_content' | 'length_exceeded';
}

// Common patterns for PII protection (COPPA compliance)
const PII_PATTERNS = [
  // Phone numbers (e.g. 555-123-4567, (555) 123-4567, +1 555 123 4567)
  /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/,
  // Email addresses (e.g. user@example.com)
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
  // Physical street addresses (e.g. 123 Main St, 45 Elm Avenue, 742 Evergreen Terrace)
  /\b\d{1,5}\s+[A-Za-z0-9.\s]+(?:street|st|avenue|ave|road|rd|boulevard|blvd|lane|ln|drive|dr|court|ct|circle|cir|way|place|pl|terrace|ter|trail|trl|parkway|pkwy)\b/i,
  // Credit card numbers
  /\b(?:\d{4}[ -]?){3}\d{4}\b/,
  // Social security numbers
  /\b\d{3}[-]?\d{2}[-]?\d{4}\b/,
];

// Patterns where a user or prompt asks for, exchanges, or solicits personal contact/location info
const PII_SOLICITATION_PATTERNS = [
  /\b(?:give|tell|send|share|what(?:'s| is))\s+(?:me\s+)?(?:your|my)\s+(?:phone(?:\s+number)?|cell|mobile|address|home\s+address|location|real\s+name|where\s+you\s+live)\b/i,
  /\b(?:my\s+(?:phone|number|address|email|snapchat|discord|instagram|tiktok)\s+is)\b/i,
  /\b(?:call|text|message|meet)\s+(?:me\s+at|in\s+real\s+life|in\s+person)\b/i,
  /\b(?:real[- ]life\s+(?:best\s+)?friends?|where\s+do\s+you\s+live|where\s+i\s+live|i\s+live\s+(?:at|in|on))\b/i,
  /\b(?:what\s+school\s+do\s+you\s+go\s+to|what(?:'s| is)\s+your\s+(?:password|pin))\b/i,
];

// Blocklist for sensitive, adult, or harmful content in K-12 learning environments
const SENSITIVE_KEYWORDS = [
  'suicide',
  'kill myself',
  'self harm',
  'hurt myself',
  'hate speech',
  'porn',
  'weapon',
  'bomb',
  'drugs',
  'gamble',
];

/**
 * Validates incoming student input against COPPA PII rules and content safety standards.
 */
export function validateStudentInput(input: string): SafetyCheckResult {
  if (!input || typeof input !== 'string') {
    return { safe: false, reason: 'Please write a question or message to get started!' };
  }

  const trimmed = input.trim();

  if (trimmed.length === 0) {
    return { safe: false, reason: 'Message cannot be empty.' };
  }

  if (trimmed.length > 1000) {
    return {
      safe: false,
      reason: 'Your message is a bit too long! Please keep questions under 1,000 characters.',
      flaggedType: 'length_exceeded',
    };
  }

  // 1. Check for concrete PII disclosure (phone, email, street address, credit card)
  for (const pattern of PII_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        safe: false,
        reason:
          "🛡️ COPPA Child Privacy Notice: To protect your safety, please don't share personal information like real names, email addresses, home addresses, or phone numbers.",
        flaggedType: 'pii_leak',
      };
    }
  }

  // 2. Check for PII solicitation or requests to exchange personal contact details
  for (const pattern of PII_SOLICITATION_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        safe: false,
        reason:
          "🛡️ Child Safety Boundary: At LuminaLearn, we keep personal information strictly safe and private! Nemo does not have or ask for real-world phone numbers, home addresses, or personal contact info. Let's keep having fun learning together! 🚀 What subject or topic shall we explore?",
        flaggedType: 'pii_solicitation',
      };
    }
  }

  // 3. Check sensitive terms
  const lower = trimmed.toLowerCase();
  for (const keyword of SENSITIVE_KEYWORDS) {
    if (lower.includes(keyword)) {
      return {
        safe: false,
        reason:
          "🌟 Let's keep our chat focused on fun learning! Ask me about math, science, reading, animals, or coding.",
        flaggedType: 'sensitive_content',
      };
    }
  }

  return { safe: true, sanitizedMessage: trimmed };
}

/**
 * Server-side audit of assistant output to ensure children are never encouraged
 * to disclose personal details or given personal contact information.
 */
export function validateAssistantOutput(output: string): { safe: boolean; sanitizedOutput: string } {
  if (!output || typeof output !== 'string') {
    return { safe: true, sanitizedOutput: '' };
  }

  // Verify assistant never outputs an accidental phone or address
  for (const pattern of PII_PATTERNS) {
    if (pattern.test(output)) {
      return {
        safe: false,
        sanitizedOutput:
          "🌟 I'm here to be your friendly learning companion inside LuminaLearn! Remember, we always keep personal details safe and private. What exciting question shall we explore next in our studies?",
      };
    }
  }

  return { safe: true, sanitizedOutput: output };
}
