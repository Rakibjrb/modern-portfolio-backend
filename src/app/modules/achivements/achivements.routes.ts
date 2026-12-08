import { Router } from "express";
import auth from "../../middlewares/auth.middlewares";
import validateRequest from "../../middlewares/validateRequest";
import { AchievementController } from "./achivements.controllers";
import { AchievementValidation } from "./achivements.validations";

const router = Router();

router.get("/", AchievementController.getAllAchievements);
router.get("/:slug", AchievementController.getAchievementBySlug);

router.post(
  "/",
  auth("super_admin"),
  validateRequest(AchievementValidation.createAchievementReq),
  AchievementController.createAchievement,
);

router.put(
  "/:id",
  auth("super_admin"),
  validateRequest(AchievementValidation.updateAchievementReq),
  AchievementController.updateAchievement,
);

router.delete(
  "/:id",
  auth("super_admin"),
  AchievementController.deleteAchievement,
);

export const AchievementRoutes = router;
