import { ProductModel } from "../products/product.model.js";
import { checkRequiredFields } from "../utlis/checkRequiredFields.js"
import { errorResponse, successResponse } from "../utlis/response.js";
import ReviewModel from "./review.model.js";

// Create Review
const createReview = async(req,res)=>{
    try{
        checkRequiredFields(req,res,"product","rating");
        const existReview  = await ReviewModel.findOne({user:req.userId,product:req.body.product});
        if(!existReview){
            const newReview = new ReviewModel({...req.body,user:req.userId});
            await newReview.save();
        }else{
            existReview.rating = req.body.rating;
            existReview.comment = req.body.comment;
            await existReview.save();
        }
        
        const reviews = await ReviewModel.find({product:req.body.product})
        if(reviews.length>0){
            const rating = reviews.reduce((acc,item)=>acc+ item.rating,0)/reviews.length;
            console.log(rating);
            await ProductModel.findByIdAndUpdate(req.body.product,{rating})
        }
        return successResponse(res,201,"Review Submited Successfully")
    }catch(error){
        return errorResponse(res,500,error.message)
    }
}

const getUsrById = async(req,res)=>{
    try{
        const userId = req.params.id;
        const reviews = await ReviewModel.find({user:userId})
        successResponse(res,200,"Review Get Successfully",reviews);
    }catch(error){
        errorResponse(res,500,error.message);
    }
}
export {createReview,getUsrById}