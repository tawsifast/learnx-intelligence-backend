import type { Request } from "express";
import { AppError } from "./AppError";

/**
 * Parses a route parameter as a positive integer, throwing 400 AppError if invalid.
 */
export const parsePositiveIntId = (
  rawId: string | undefined,
  field = "id",
): number => {
  if (!rawId || !/^\d+$/.test(rawId)) {
    throw new AppError(400, "Validation Error", [
      { field, message: `Invalid ${field}` },
    ]);
  }
  const parsed = Number(rawId);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new AppError(400, "Validation Error", [
      { field, message: `Invalid ${field}` },
    ]);
  }
  return parsed;
};

/**
 * Resolves the authenticated user id from req.user set by auth middleware.
 */
export const getRequestUserId = (req: Request): number => {
  if (!req.user?.id) {
    throw new AppError(401, "Unauthorized access");
  }
  return req.user.id;
};
