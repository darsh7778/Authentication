import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";

const authRouter = Router();

/**
 * @route POST /api/auth/register
*/
authRouter.post("/register", authController.register);

/**
 * @route POST /api/auth/login
*/
authRouter.post("/login", authController.login);

/**
 * @route GET /api/auth/get-me
*/
authRouter.get("/get-me", authController.getMe);

/**
 * @route POST /api/auth/refresh-token
*/
authRouter.get("/refresh-token", authController.refreshToken);

/**
 * @route POST /api/auth/logout
*/
authRouter.get("/logout", authController.logout);

/**
 * @route GET /api/auth/logout-all
 * @description Logout from all devices
 */
authRouter.get("/logout-all", authController.logoutAll);

/**
 * @route GET /api/auth/verify-email
 * @description Verify email
 */
authRouter.get("/verify-email", authController.verifyEmail);




export default authRouter;