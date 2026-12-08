import { Request, Response } from "express";
import httpStatus from "http-status";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { AchievementService } from "./achivements.services";

const getAllAchievements = catchAsync(async (req: Request, res: Response) => {
  const result = await AchievementService.getAllAchievements();

  sendResponse(req, res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Achievements retrieved successfully",
    data: result,
  });
});

const getAchievementBySlug = catchAsync(async (req: Request, res: Response) => {
  const { slug } = req.params;
  const result = await AchievementService.getAchievementBySlug(slug as string);

  sendResponse(req, res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Achievement retrieved successfully",
    data: result,
  });
});

export const AchievementController = {
  getAllAchievements,
  getAchievementBySlug,
};
