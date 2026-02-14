import express from "express";
import { deleteUserByAdmin, getAllUser, loginUser, logOutUser, registerUser, updateUser, updateUserRoleByAdmin } from "./user.controller.js";
import { verifyAdminMiddleware, verifyUserMiddleware } from "../middleware/userMiddleWare.js";
const userRouter = express.Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.post('/logout',logOutUser);
userRouter.get('/user',verifyUserMiddleware,verifyAdminMiddleware,getAllUser);
// Delete User By Admin
userRouter.delete('/user/:id',verifyUserMiddleware,verifyAdminMiddleware,deleteUserByAdmin);

// Update User By User
userRouter.put('/user/update',verifyUserMiddleware,updateUser);
// Update User Role By Admin
userRouter.put('/user/:id',verifyUserMiddleware,verifyAdminMiddleware,updateUserRoleByAdmin);


export default userRouter;