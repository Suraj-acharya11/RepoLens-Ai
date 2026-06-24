import { Router } from "express";
import * as authController from "../controllers/authController";
import { authenticate } from "../middlewares/authMiddleware";
import { asyncHandler } from "../middlewares/errorMiddleware";

const router = Router();

router.post("/register", asyncHandler(authController.register));
router.post("/login", asyncHandler(authController.login));
router.get("/me", authenticate, asyncHandler(authController.getMe));
router.post("/logout", authenticate, asyncHandler(authController.logout));

export default router;
