import express from 'express';
const router = express.Router();
import { createSubCategory, getAllSubCategories, getSubCategoriesByCategory, getSubCategoryById, getSubCategoryByName, updateSubCategory } from '../controller/subCategoryController.js';

// SubCategory Routes -> operations for subcategories, including creating, retrieving, updating, subcategories
router.post('/categories/:categoryId/subcategories', createSubCategory);
router.get('/subcategories', getAllSubCategories);
router.get('/categories/:categoryId/subcategories', getSubCategoriesByCategory);        
router.get('/subcategories/:id', getSubCategoryById);
router.get('/subcategories/name/:name', getSubCategoryByName);
router.put('/subcategories/:id', updateSubCategory);

export default router;
