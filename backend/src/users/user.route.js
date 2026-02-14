import express from "express";
import { getAllUser, loginUser, logOutUser, registerUser } from "./user.controller.js";
import { verifyAdminMiddleware, verifyUserMiddleware } from "../middleware/userMiddleWare.js";
const userRouter = express.Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.post('/logout',logOutUser);
userRouter.get('/user',verifyUserMiddleware,verifyAdminMiddleware,getAllUser);

export default userRouter;