import { z } from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Task title must be at least 3 characters")
    .max(100, "Task title must not exceed 100 characters"),

  priority: z.enum(["High", "Medium", "Low"]),
});