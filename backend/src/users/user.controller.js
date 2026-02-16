import jwt from "jsonwebtoken";
import userModel from "./user.model.js";
import bcrypt from "bcrypt";
import { errorResponse, successResponse } from "../utlis/response.js";
import { checkRequiredFields } from "../utlis/checkRequiredFields.js";
// register User Controller
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    checkRequiredFields(req,res,"name","email","password");
    // Check Exists User
    const existingUser = await userModel.findOne({email:email});
    if(existingUser){
        return errorResponse(res,400,"User Already Exists");
    }
    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = new userModel({
      name,
      email,
      password:hashedPassword,
    });
    await newUser.save();
    return successResponse(res,201,"User Registered Successfully",{
      user:newUser
    });
  } catch (error) {
    return errorResponse(res,500,error.message);
}
}
// Login User Conroller
const loginUser = async(req,res)=>{
  try{
    const {email,password} = req.body;
    if(!email || !password){
      return errorResponse(res,400,"All Fields are Required");
    }
    const existingUser = await userModel.findOne({email});
    if(!existingUser){
      return errorResponse(res,400,"Invalid Credentials");
    }
    const isPasswordMatch = await bcrypt.compare(password,existingUser.password);
    if(!isPasswordMatch){
      return errorResponse(res,400,"Invalid Credentials");
    }
    const token = jwt.sign({
      userId:existingUser._id,
      userRole:existingUser.role
    },process.env.JWT_SECRET);
    const  user={
        _id:existingUser._id,
        name:existingUser.name,
        email:existingUser.email,
        role:existingUser.role,
        bio:existingUser.bio,
        profession:existingUser.profession,
        profileImage:existingUser.profileImage
      }
    res.cookie("token",token,);
    return successResponse(res,200,"User Logged In Successfully",{
      user,
      token
    });
  }catch(error){
    return errorResponse(res,500,error.message);
  }
}
// Logout User Controller
const logOutUser = async(req,res)=>{
  try{
    res.clearCookie("token");
   return successResponse(res,200,"User Logged Out Successfully");
  }catch(error){
    return errorResponse(res,500,error.message);
  }
}
// Get All User Controller
const getAllUser = async(req,res)=>{
  try{
    const users = await userModel.find({},"-password").sort({createdAt:-1});
    return successResponse(res,200,"All Users",users);
  }catch(error){
    return errorResponse(res,500,error.message);
  }
}
//Delete User Controller
const deleteUserByAdmin = async(req,res)=>{
  try{
    const userId = req.params.id;
    await userModel.findByIdAndDelete(userId);
    return successResponse(res,200,"User Deleted Successfully");
  }catch(error){
    return errorResponse(res,500,error.message);
  }
}
// Update User Role By Admin
const updateUserRoleByAdmin = async(req,res)=>{
  try{
    const userId = req.params.id;
    const {role} = req.body;
    await userModel.findByIdAndUpdate(userId,{role},{new:true});
    return successResponse(res,200,"User Role Updated Successfully");
  }catch(error){
    return errorResponse(res,500,error.message);
  }
}
// update User Controller
const updateUser = async(req,res)=>{
  try{
    const userId = req.userId;
    const {name,email,password,bio,profession,profileImage} = req.body;
    if(req.body.role){
      return errorResponse(res,403,"Only Admin Can Update Role");
    }
    const updateData = {};
    if(name) updateData.name = name;
    if(email) updateData.email = email;
    if(password) updateData.password = await bcrypt.hash(password,10);
    if(bio) updateData.bio = bio;
    if(profession) updateData.profession = profession;
    if(profileImage) updateData.profileImage = profileImage;
    const updatedUser = await userModel.findByIdAndUpdate(userId,updateData,{new:true}).select("-password");
    return successResponse(res,200,"User Updated Successfully",updatedUser);
  }catch(error){
    return errorResponse(res,500,error.message);
  }
}
export { registerUser,loginUser,logOutUser,getAllUser,deleteUserByAdmin,updateUserRoleByAdmin,updateUser};  