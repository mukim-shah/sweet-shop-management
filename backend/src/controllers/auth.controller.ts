import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service";
import { generateToken } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  const user = await registerUser(req.body.email, req.body.password);
  res.json({ token: generateToken(user) });
};

export const login = async (req: Request, res: Response) => {
  const user = await loginUser(req.body.email, req.body.password);
  res.json({ token: generateToken(user) });
};
