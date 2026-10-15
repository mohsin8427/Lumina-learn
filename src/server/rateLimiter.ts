import type { Request, Response, NextFunction } from 'express';

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

// In-memory sliding window rate limiter
const ipRequests = new Map<string, RateLimitRecord>();

const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 25; // 25 queries per minute per user

export function aiRateLimiter(req: Request, res: Response, next: NextFunction): void {
  const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown-client';
  const now = Date.now();

  const record = ipRequests.get(clientIp);

  if (!record || now > record.resetTime) {
    ipRequests.set(clientIp, {
      count: 1,
      resetTime: now + WINDOW_MS,
    });
    return next();
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSeconds = Math.ceil((record.resetTime - now) / 1000);
    res.status(429).json({
      error: 'Rate limit exceeded',
      message: `🌟 Whoa, super learner! Let's take a quick breather (${retryAfterSeconds}s) before our next question so our learning gears can rest!`,
      retryAfter: retryAfterSeconds,
    });
    return;
  }

  record.count += 1;
  next();
}
