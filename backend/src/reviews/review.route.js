import express from 'express';
import { createReview, getUsrById } from './review.controller.js';
import { verifyUserMiddleware } from '../middleware/userMiddleWare.js';
const reviewRoute = express.Router();

reviewRoute.post('/create',verifyUserMiddleware,createReview)
reviewRoute.get('/:id',getUsrById);

export default reviewRoute
