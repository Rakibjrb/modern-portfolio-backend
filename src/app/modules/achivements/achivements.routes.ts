import { Router } from "express";
import { AchievementController } from "./achivements.controllers";

const router = Router();

router.get("/", AchievementController.getAllAchievements);
router.get("/:slug", AchievementController.getAchievementBySlug);

export const AchievementRoutes = router;
