import express from "express"
import { authCheck, getProfile, login, logout, requestPasswordReset, resetPassword, signup, updateProfile } from "../controllers/authController.js";
import protectRoute from "../middleware/protectRoute.js";
import loginLimit from "../lib/loginLimiter.js";

const authRouter = express.Router();

authRouter.post('/signup',signup);
authRouter.post('/login',loginLimit,login);
authRouter.post('/logout',logout);
authRouter.post('/forgot-password',requestPasswordReset);
authRouter.patch('/reset-password',resetPassword);

authRouter.get('/check',protectRoute,authCheck);
authRouter.get('/profile',protectRoute,getProfile);
authRouter.patch('/profile',protectRoute,updateProfile);

export default authRouter;
