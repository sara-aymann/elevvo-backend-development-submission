import { Request, Response, NextFunction } from 'express';

// Custom global Observability Middleware.
// Logs every incoming request's ISO timestamp, HTTP method, URL path,
// and total processing execution time in milliseconds.
export function observabilityLogger(req: Request, res: Response, next: NextFunction): void {
  const startTime = process.hrtime.bigint();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const endTime = process.hrtime.bigint();
    const durationMs = Number(endTime - startTime) / 1_000_000;
    console.log(
      `[${timestamp}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${durationMs.toFixed(2)}ms)`
    );
  });

  next();
}
