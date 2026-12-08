import httpStatus from "http-status";
import AppError from "../../errors/AppError";
import { IAchivements } from "./achivements.interface";
import { Achievement } from "./achivements.schema";

const getAllAchievements = async (): Promise<IAchivements[]> => {
  const result = await Achievement.find()
    .select("title slug thumbnail order")
    .sort({ order: 1, createdAt: -1 });
  return result;
};

const getAchievementBySlug = async (slug: string): Promise<IAchivements> => {
  const result = await Achievement.findOne({ slug: slug.toLowerCase().trim() });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Achievement not found!");
  }
  return result;
};

export const AchievementService = {
  getAllAchievements,
  getAchievementBySlug,
};
