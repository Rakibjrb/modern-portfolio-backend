import { z } from "zod";

const createAchievementReq = z.object({
  body: z.object({
    title: z.string({ required_error: "Title is required" }).trim().min(1),
    slug: z.string().trim().optional(),
    thumbnail: z.string({ required_error: "Thumbnail is required" }).min(1),
    images: z.array(z.string()).default([]),
    details: z.string({ required_error: "Details are required" }).min(1),
    order: z.number().int().default(0),
  }),
});

const updateAchievementReq = z.object({
  body: z.object({
    title: z.string().trim().min(1).optional(),
    slug: z.string().trim().optional(),
    thumbnail: z.string().min(1).optional(),
    images: z.array(z.string()).optional(),
    details: z.string().min(1).optional(),
    order: z.number().int().optional(),
  }),
});

export const AchievementValidation = {
  createAchievementReq,
  updateAchievementReq,
};
