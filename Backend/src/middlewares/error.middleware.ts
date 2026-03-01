import type {
  Request,
  Response,
  NextFunction,
} from "express";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const status = (err as { status?: number }).status ?? 500;
  console.error(`Error: something went wrong  ${status}`);
  res.status(status).json({
    success: false,
    error: {
      message: "something went wrong",
    },
  });
}
