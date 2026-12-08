import httpStatus from "http-status";
import AppError from "../../errors/AppError";
import { MediaService } from "../shared/services/upload.services";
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

const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const createAchievement = async (
  payload: Partial<IAchivements>,
): Promise<IAchivements> => {
  const slug = payload.slug
    ? payload.slug.toLowerCase().trim()
    : generateSlug(payload.title as string);

  const existing = await Achievement.findOne({ slug });
  if (existing) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Achievement with this slug already exists!",
    );
  }

  const result = await Achievement.create({ ...payload, slug });
  return result;
};

const updateAchievement = async (
  id: string,
  payload: Partial<IAchivements>,
): Promise<IAchivements | null> => {
  const existing = await Achievement.findById(id);
  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Achievement not found!");
  }

  const updated = await Achievement.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  return updated;
};

const extractCloudinaryPublicId = (urlOrId: string): string => {
  if (!urlOrId.includes("/")) return urlOrId;
  const match = urlOrId.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[^.]+)?$/);
  return match ? match[1] : urlOrId;
};

const deleteAchievement = async (id: string): Promise<IAchivements | null> => {
  const existing = await Achievement.findById(id);
  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Achievement not found!");
  }

  const deleted = await Achievement.findByIdAndDelete(id);

  const mediaUrls = [existing.thumbnail, ...(existing.images || [])].filter(
    Boolean,
  );
  if (mediaUrls.length > 0) {
    await Promise.allSettled(
      mediaUrls.map((url) =>
        MediaService.delete(extractCloudinaryPublicId(url)),
      ),
    );
  }

  return deleted;
};

export const AchievementService = {
  getAllAchievements,
  getAchievementBySlug,
  createAchievement,
  updateAchievement,
  deleteAchievement,
};
