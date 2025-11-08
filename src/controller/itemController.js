import Item from '../models/Item.js';
import Category from '../models/Category.js';
import SubCategory from '../models/SubCategory.js';

// here we have functions for various operations on items
// Create Item used for creating a new item
export const createItem = async (req, res, next) => {
  try {
    const { name, image, description, categoryId, subCategoryId, taxApplicability, tax, baseAmount, discount } = req.body;

    if (!name || !baseAmount || !taxApplicability === undefined) {
      return res.status(400).json({ error: 'Item name, baseAmount, and taxApplicability are required' });
    }

    // Verify category exists
    if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
    }

    // Verify subcategory exists if provided
    if (subCategoryId) {
      const subCategory = await SubCategory.findById(subCategoryId);
      if (!subCategory) {
        return res.status(404).json({ error: 'SubCategory not found' });
      }
    }

    const item = await Item.create({
      name,
      image,
      description,
      categoryId,
      subCategoryId,
      taxApplicability,
      tax,
      baseAmount,
      discount: discount || 0
    });

    res.status(201).json({
      message: 'Item created successfully',
      data: item
    });
  } catch (error) {
    next(error);
  }
};

// Get all items used for retrieving all items 
export const getAllItems = async (req, res, next) => {
  try {
    const items = await Item.find()
      .populate('categoryId', 'name')
      .populate('subCategoryId', 'name');
    res.json({
      message: 'Items retrieved successfully',
      count: items.length,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

// Get items by category ID
export const getItemsByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const items = await Item.find({ categoryId }).populate('subCategoryId', 'name');
    res.json({
      message: 'Items retrieved successfully',
      count: items.length,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

// Get items by subcategory ID
export const getItemsBySubCategory = async (req, res, next) => {
  try {
    const { subCategoryId } = req.params;

    const subCategory = await SubCategory.findById(subCategoryId);
    if (!subCategory) {
      return res.status(404).json({ error: 'SubCategory not found' });
    }

    const items = await Item.find({ subCategoryId }).populate('categoryId', 'name');
    res.json({
      message: 'Items retrieved successfully',
      count: items.length,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

// To get item by item ID
export const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id)
      .populate('categoryId', 'name')
      .populate('subCategoryId', 'name');

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({
      message: 'Item retrieved successfully',
      data: item
    });
  } catch (error) {
    next(error);
  }
};

// Get item by name
export const getItemByName = async (req, res, next) => {
  try {
    const { name } = req.params;
    const item = await Item.findOne({ 
      name: { $regex: name, $options: 'i' } 
    })
      .populate('categoryId', 'name')
      .populate('subCategoryId', 'name');

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({
      message: 'Item retrieved successfully',
      data: item
    });
  } catch (error) {
    next(error);
  }
};

// Search items by name (Query Parameter)
export const searchItems = async (req, res, next) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({ error: 'Search name is required' });
    }

    const items = await Item.find({
      name: { $regex: name, $options: 'i' }
    })
      .populate('categoryId', 'name')
      .populate('subCategoryId', 'name');

    res.json({
      message: 'Items searched successfully',
      count: items.length,
      data: items
    });
  } catch (error) {
    next(error);
  }
};

// Update Item
export const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const item = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    })
      .populate('categoryId', 'name')
      .populate('subCategoryId', 'name');

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({
      message: 'Item updated successfully',
      data: item
    });
  } catch (error) {
    next(error);
  }
};
