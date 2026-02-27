import express from "express";
import cors from "cors";
import dotenv from "dotenv/config";
import connectDB from "./Config/connectDb.js";
import userRouter from "./src/users/user.route.js";
import categoryRoute from "./src/category/category.route.js";
import productRoute from "./src/products/product.route.js";
import reviewRoute from "./src/reviews/review.route.js";
import cookieParser from "cookie-parser";
const PORT = process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use(cookieParser())
app.use(cors({
    credentials:true,
    origin:"http://localhost:5173"
}));
connectDB();
app.get('/',(req,res)=>{
    res.send("All Time Bazar Server is Running");
});
app.use('/api/auth',userRouter);
app.use('/api/category',categoryRoute);
app.use('/api/product',productRoute);
app.use('/api/review',reviewRoute);
app.listen(PORT,()=>{
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
});
