import { IAchivements } from "./achivements.interface";
import { Achievement } from "./achivements.schema";

const getAllAchievements = async (): Promise<IAchivements[]> => {
  const result = await Achievement.find()
    .select("title slug thumbnail order")
    .sort({ order: 1, createdAt: -1 });
  return result;
};

export const AchievementService = {
  getAllAchievements,
};
