export interface SafetyCheckResult {
  safe: boolean;
  reason?: string;
  sanitizedMessage?: string;
}

// Common patterns for PII protection (COPPA compliance)
const PII_PATTERNS = [
  // Phone numbers (e.g. 555-123-4567, (555) 123-4567, +1 555 123 4567)
  /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/,
  // Email addresses (e.g. user@example.com)
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
  // Physical street addresses (e.g. 123 Main St, 45 Elm Avenue)
  /\b\d{1,5}\s+[A-Za-z0-9.\s]+(?:street|st|avenue|ave|road|rd|boulevard|blvd|lane|ln|drive|dr|court|ct|circle|cir)\b/i,
  // Credit card numbers
  /\b(?:\d{4}[ -]?){3}\d{4}\b/,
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
    };
  }

  // Check for PII disclosure
  for (const pattern of PII_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        safe: false,
        reason:
          "🛡️ COPPA Safety Notice: To protect your privacy, please don't share personal information like real names, email addresses, or phone numbers.",
      };
    }
  }

  // Check sensitive terms
  const lower = trimmed.toLowerCase();
  for (const keyword of SENSITIVE_KEYWORDS) {
    if (lower.includes(keyword)) {
      return {
        safe: false,
        reason:
          "🌟 Let's keep our chat focused on fun learning! Ask me about math, science, reading, animals, or coding.",
      };
    }
  }

  return { safe: true, sanitizedMessage: trimmed };
}
