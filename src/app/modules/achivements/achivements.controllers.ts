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

const createAchievement = catchAsync(async (req: Request, res: Response) => {
  const result = await AchievementService.createAchievement(req.body);

  sendResponse(req, res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Achievement created successfully",
    data: result,
  });
});

const updateAchievement = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await AchievementService.updateAchievement(
    id as string,
    req.body,
  );

  sendResponse(req, res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Achievement updated successfully",
    data: result,
  });
});

const deleteAchievement = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await AchievementService.deleteAchievement(id as string);

  sendResponse(req, res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Achievement deleted successfully",
    data: result,
  });
});

export const AchievementController = {
  getAllAchievements,
  getAchievementBySlug,
  createAchievement,
  updateAchievement,
  deleteAchievement,
};
