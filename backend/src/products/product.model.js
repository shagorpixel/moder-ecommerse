
import { mongoose } from 'mongoose';
const productSchema = new mongoose.Schema({
    name:{
        required:true,
        type:String,
    },
    category:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'Category'
    },
    description:String,
    price:{
        type:Number,
        required:true
    },
    oldPrice:Number,
    image:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        default:0
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    }
},{timestamps:true});

const ProductModel = mongoose.models.Product || mongoose.model("Product",productSchema);
export {ProductModel}