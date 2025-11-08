import express from 'express';
const router = express.Router();
import { createCategory, getAllCategories, getCategoryById, getCategoryByName, updateCategory } from '../controller/categoryController.js';

// here we define our category routes -> operations for categories, including creating, retrieving, updating, categories
router.post('/categories', createCategory);
router.get('/categories', getAllCategories);
router.get('/categories/:id', getCategoryById);
router.get('/categories/name/:name', getCategoryByName);
router.put('/categories/:id', updateCategory);

export default router;
