import { checkRequiredFields } from '../utlis/checkRequiredFields.js';
import { errorResponse, successResponse } from '../utlis/response.js';
import Category from './category.model.js';

// get All Category Controller
const getAllCategory = async(req,res)=>{
    try{
        const categories  = await Category.find().populate('user',"name email")
        successResponse(res,200,"All Categories",categories)
    }catch(error){
        errorResponse(res,500,error.messages)
    }
}
// Create Category Controller
const crateCategory = async(req,res)=>{
    try{
        checkRequiredFields(req,res,"name");
        const existsCategory = await Category.findOne({name:req.body.name});
     
        if(existsCategory){
            errorResponse(res,400,"Category Already Exists")
        }
        const newCategory = new Category({
            ...req.body,
            user:req.userId
        })
        await newCategory.save()
        successResponse(res,200,"Category Created Successfully",newCategory)
    }catch(error){
        errorResponse(res,500,error.message);
    }
}
// Update Category Controller
const updateCategory = async(req,res)=>{
    try{
        const id = req.params.id;
        const updateCategory ={};
        if(req.body.name) updateCategory.name = req.body.name;
        if(req.body.description) updateCategory.description = req.body.description
        await Category.updateOne({_id:id},updateCategory);
        successResponse(res,200,"Category Update Successfully");
    }catch(error){
        errorResponse(res,500,error.message);
    }
}


export {crateCategory,getAllCategory,updateCategory}