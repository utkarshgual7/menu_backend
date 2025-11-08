import express from 'express';
const router = express.Router();
import { createItem, getAllItems, getItemsByCategory, getItemsBySubCategory, searchItems, getItemById, getItemByName, updateItem } from '../controller/itemController.js';

// Item Routes ->  operations for items, including creating, retrieving, updating items
router.post('/items', createItem);
router.get('/items', getAllItems);
router.get('/categories/:categoryId/items', getItemsByCategory);
router.get('/subcategories/:subCategoryId/items', getItemsBySubCategory);
router.get('/items/search', searchItems);
router.get('/items/:id', getItemById);
router.get('/items/name/:name', getItemByName);
router.put('/items/:id', updateItem);

export default router;
