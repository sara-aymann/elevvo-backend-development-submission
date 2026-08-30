import { Request, Response, NextFunction } from 'express';

// Bonus: custom security middleware. Checks for an `x-api-key` header
// and rejects unauthorized requests with a 401 JSON error payload.
const VALID_API_KEY = process.env.API_KEY ?? 'dev-secret-key';

export function requireAPIKey(req: Request, res: Response, next: NextFunction): void {
  const key = req.header('x-api-key');

  if (!key || key !== VALID_API_KEY) {
    res.status(401).json({ error: 'Unauthorized', message: 'Missing or invalid x-api-key header' });
    return;
  }

  next();
}
