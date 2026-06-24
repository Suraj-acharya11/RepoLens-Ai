import { Request, Response } from "express";
import * as authService from "../services/authService";
import {
  loginSchema,
  registerSchema,
} from "../validators/authValidators";

export async function register(req: Request, res: Response): Promise<void> {
  const input = registerSchema.parse(req.body);
  const user = await authService.registerUser(input);

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    data: { user },
  });
}

export async function login(req: Request, res: Response): Promise<void> {
  const input = loginSchema.parse(req.body);
  const result = await authService.loginUser(input);

  res.json({
    success: true,
    message: "Login successful",
    data: result,
  });
}

export async function getMe(req: Request, res: Response): Promise<void> {
  const user = await authService.getCurrentUser(req.userId!);

  res.json({
    success: true,
    message: "User profile fetched",
    data: { user },
  });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  res.json({
    success: true,
    message: "Logout successful",
  });
}
