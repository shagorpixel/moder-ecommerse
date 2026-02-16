import express from 'express';
import { crateCategory, getAllCategory, updateCategory } from './category.controller.js';
import { verifyAdminMiddleware, verifyUserMiddleware } from '../middleware/userMiddleWare.js';
const categoryRoute = express.Router();

// Get All Category
categoryRoute.get('/',getAllCategory)
// Create Category
categoryRoute.post('/',verifyUserMiddleware,verifyAdminMiddleware,crateCategory);
// Update Category
categoryRoute.put('/update/:id',verifyUserMiddleware,verifyAdminMiddleware,updateCategory);

export default categoryRoute;
