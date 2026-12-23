export type Role = "student" | "instructor" | "admin";

export interface JwtUserPayload {
  id: number;
  role: Role;
}

export interface ValidationErrorItem {
  field: string;
  message: string;
}
