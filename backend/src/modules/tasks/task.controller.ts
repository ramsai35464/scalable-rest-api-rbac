import { Response } from "express";
import prisma from "../../config/db";
import { AuthRequest } from "../../middleware/auth";

export const getTasks = async (req: AuthRequest, res: Response) => {
  const tasks = await prisma.task.findMany({
    where: { userId: req.user!.userId },
    orderBy: { createdAt: "desc" },
  });

  res.json(tasks);
};

export const createTask = async (req: AuthRequest, res: Response) => {
  const { title, description } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      userId: req.user!.userId,
    },
  });

  res.status(201).json(task);
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await prisma.task.updateMany({
    where: {
      id,
      userId: req.user!.userId,
    },
    data: req.body,
  });

  res.json({ message: "Task updated" });
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await prisma.task.deleteMany({
    where: {
      id,
      userId: req.user!.userId,
    },
  });

  res.json({ message: "Task deleted" });
};
