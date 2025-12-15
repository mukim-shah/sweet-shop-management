import prisma from "../utils/prisma";
import { hashPassword, comparePassword } from "../utils/password";

export const registerUser = async (email: string, password: string) => {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw new Error("User exists");

  return prisma.user.create({
    data: { email, password: await hashPassword(password) }
  });
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await comparePassword(password, user.password)))
    throw new Error("Invalid email or password");
  return user;
};
