import { Router } from "express";
import { AchievementController } from "./achivements.controllers";

const router = Router();

router.get("/", AchievementController.getAllAchievements);

export const AchievementRoutes = router;
