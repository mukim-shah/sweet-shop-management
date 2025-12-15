import prisma from "../utils/prisma";

export const createSweet = (data: any) =>
  prisma.sweet.create({ data });

export const getAllSweets = () =>
  prisma.sweet.findMany();

export const updateSweet = (id: string, data: any) =>
  prisma.sweet.update({ where: { id }, data });

export const deleteSweet = (id: string) =>
  prisma.sweet.delete({ where: { id } });

export const searchSweets = (q: any) =>
  prisma.sweet.findMany({
    where: {
      name: q.name ? { contains: q.name } : undefined,
      category: q.category ? { contains: q.category } : undefined
    }
  });
