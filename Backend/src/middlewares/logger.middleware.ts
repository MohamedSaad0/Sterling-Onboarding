import type { Request, Response, NextFunction } from "express";

export function loggerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {


  res.on("finish", () => {
    console.log(
      `[${req.method}] ${req.originalUrl} ${res.statusCode}`
    );
  });

  next();
}