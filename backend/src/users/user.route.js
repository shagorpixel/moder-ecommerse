import express from "express";
const userRouter = express.Router();

userRouter.get('/',(req,res)=>{
    res.send("User Route is Running");
});

export default userRouter;