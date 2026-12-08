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

export const AchievementController = {
  getAllAchievements,
};
