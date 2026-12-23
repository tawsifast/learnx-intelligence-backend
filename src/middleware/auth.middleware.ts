import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import type { Role } from "../types";
import { AppError } from "../utils/AppError";

const VALID_ROLES: ReadonlySet<Role> = new Set([
  "student",
  "instructor",
  "admin",
]);

const isRole = (value: unknown): value is Role =>
  typeof value === "string" && VALID_ROLES.has(value as Role);

const auth = (...roles: Role[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      next(new AppError(401, "Unauthorized access"));
      return;
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : authHeader.trim();

    if (!token) {
      next(new AppError(401, "Unauthorized access"));
      return;
    }

    try {
      const decoded = jwt.verify(token, config.jwt_secret) as JwtPayload;

      if (
        typeof decoded !== "object" ||
        decoded === null ||
        typeof decoded.id !== "number" ||
        !isRole(decoded.role)
      ) {
        next(new AppError(401, "Unauthorized access"));
        return;
      }

      if (roles.length > 0 && !roles.includes(decoded.role)) {
        next(new AppError(403, "Forbidden access"));
        return;
      }

      req.user = {
        id: decoded.id,
        role: decoded.role,
      };

      next();
    } catch {
      next(new AppError(401, "Unauthorized access"));
    }
  };
};

export default auth;
