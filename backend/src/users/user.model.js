import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        required:true,
        type:String,
    },
    userName:{
        unique:true,
        required:true,
        type:String,
    },
    email:{
        required:true,
        type:String,
        unique:true,
    },
    password:{
        required:true,
        type:String,
    },
    profileImage:String,
    bio:{
        type:String,
        maxLength:150,
    },
    profession:String,
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    }
},{timestamps:true});

const userModel = mongoose.models.User || mongoose.model("User",userSchema);

export default userModel;