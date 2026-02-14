import jwt from "jsonwebtoken";
import userModel from "./user.model.js";
import bcrypt from "bcrypt";
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All Fields are Required",
      });
    }
    // Check Exists User
    const existingUser = await userModel.findOne({email:email});
    if(existingUser){
        return res.status(400).json({
            success:false,      
            message:"User Already Exists"
        })
    }
    const hashedPassword = await bcrypt.hash(password,10);
    console.log("Hashed Password:", hashedPassword);
    const newUser = new userModel({
      name,
      email,
      password:hashedPassword,
    });
    await newUser.save();
    res.json({
      success: true,
      message: "User Registered Successfully",
      data: newUser,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

const loginUser = async(req,res)=>{
  try{
    const {email,password} = req.body;
    if(!email || !password){
      return res.status(400).json({
        success:false,
        message:"All Fields are Required"
      })
    }
    const existingUser = await userModel.findOne({email});
    if(!existingUser){
      return res.status(400).json({
        success:false,
        message:"Invalid Credentials"
      })
    }
    const isPasswordMatch = await bcrypt.compare(password,existingUser.password);
    if(!isPasswordMatch){
      return res.status(400).json({
        success:false,
        message:"Invalid Credentials"
      })
    }
    const token = jwt.sign({
      id:existingUser._id
    },process.env.JWT_SECRET);
    res.cookie("token",token,);
    res.status(200).json({
      success:true,
      message:"User Logged In Successfully", 
      user:{
        _id:existingUser._id,
        name:existingUser.name,
        email:existingUser.email,
        role:existingUser.role,
        bio:existingUser.bio,
        profession:existingUser.profession,
        profileImage:existingUser.profileImage
      },
      token:token
    });
  }catch(error){
    res.status(500).json({
      success:false,
      message:error.message
    });
  }
}
const logOutUser = async(req,res)=>{
  try{
    res.clearCookie("token");
    res.status(200).json({
      success:true,
      message:"User Logged Out Successfully"
    })
  }catch(error){
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}
export { registerUser,loginUser,logOutUser };
