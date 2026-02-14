import express from "express";
import { loginUser, logOutUser, registerUser } from "./user.controller.js";
const userRouter = express.Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.post('/logout',logOutUser);

export default userRouter;