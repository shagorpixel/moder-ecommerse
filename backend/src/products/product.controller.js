import ReviewModel from "../reviews/review.model.js";
import { checkRequiredFields } from "../utlis/checkRequiredFields.js";
import { errorResponse, successResponse } from "../utlis/response.js";
import { ProductModel } from "./product.model.js";

// Create Product Controller
const createProduct = async (req, res) => {
  try {
    checkRequiredFields(req, res, "name", "category", "price", "image");
    const userData = new ProductModel({
      ...req.body,
      author: req.userId,
    });
    const newUser = await userData.save();
    return successResponse(res, 201, "Product Created Successfully", newUser);
  } catch (error) {
    errorResponse(res, 500, error.message);
  }
};

// get all products
const getAllProdducts = async (req, res) => {
  try {
    const {
      category,
      color,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
    } = req.query;
    console.log(minPrice, maxPrice);
    const filter = {};
    if (category && category !== "All") {
      filter.category = category;
    }
    if (color && color !== "All") {
      filter.color = color;
    }
    if (minPrice) {
      const min = parseFloat(minPrice);
      if (!isNaN(min)) {
        filter.price = { $gte: min };
      }
    }
    if ( maxPrice) {
      const max = parseFloat(maxPrice);
      if (!isNaN(max)) {
        filter.price = { $gte: max };
      }
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const totalProducts = await ProductModel.countDocuments(filter);
    const totalPages = Math.ceil(totalProducts / parseInt(limit));
    const products = await ProductModel.find(filter)
      .limit(parseInt(limit))
      .skip(skip)
      .populate("author", "name email")
      .populate("category", "name")
      .sort({ createdAt: 1 });
    successResponse(res, 200, "Product Get Successfully", {
      products,
      totalProducts,
      totalPages,
    });
  } catch (error) {
    errorResponse(res, 500, error.message);
  }
};
// getSingle Product
const getSingleProduct = async (req, res) => {
  try {
    const product = await ProductModel.findById(req.params.id)
      .populate("category", "name")
      .populate("author", "name email");
    if (!product) {
      errorResponse(res, 404, "Product Not Found");
    }
    const reviews = await ReviewModel.find({ product: product._id }).populate("user","name");
    successResponse(res, 200, "Product Find Successfully", {
      product,
      reviews,
    });
  } catch (error) {
    errorResponse(res, 500, error.message);
  }
};
// Update Product Controller
const updateProduct = async (req, res) => {
  try {
    const ProductId = req.params.id;
    const data = req.body;
    const updateProduct = await ProductModel.findByIdAndUpdate(ProductId, data);
    successResponse(res, 200, "Product Update Successfully", updateProduct);
  } catch (error) {
    errorResponse(res, 500, error.message);
  }
};
//Delete Product
const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    await ProductModel.findByIdAndDelete(productId);
    await ReviewModel.deleteMany({ product: productId });
    successResponse(res, 200, "Product Delete Successfully");
  } catch (error) {
    errorResponse(res, 500, error.message);
  }
};

export {
  createProduct,
  updateProduct,
  getAllProdducts,
  deleteProduct,
  getSingleProduct,
};
