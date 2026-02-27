import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    comment:{
        type:String,
        maxlength:150
    },
    rating:{
        type:Number,
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Product"
    }
},{timestamps:true})

const ReviewModel = mongoose.models.ReviewModel || mongoose.model("Review",reviewSchema)
export default ReviewModel;