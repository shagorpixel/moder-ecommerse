import express from 'express';
import { createProduct, deleteProduct, getAllProdducts, getSingleProduct, updateProduct } from './product.controller.js';
import { verifyAdminMiddleware, verifyUserMiddleware } from '../middleware/userMiddleWare.js';
const productRoute = express.Router();

productRoute.get('/',getAllProdducts);
productRoute.get('/:id',getSingleProduct);
productRoute.post('/create',verifyUserMiddleware,verifyAdminMiddleware,createProduct);
productRoute.put('/update/:id',updateProduct);
productRoute.delete('/delete/:id',deleteProduct);


export default productRoute;