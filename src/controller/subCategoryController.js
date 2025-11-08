import SubCategory from '../models/SubCategory.js';
import Category from '../models/Category.js';

// here we have functions for various operations on subcategories
// Create subcaategory used for creating a new subcategory
export const createSubCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const { name, image, description, taxApplicability, tax } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Subcategory name is required' });
    }

    // Verify category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const subCategory = await SubCategory.create({
      name,
      image,
      description,
      categoryId,
      taxApplicability: taxApplicability || category.taxApplicability,
      tax: tax || category.tax
    });

    res.status(201).json({
      message: 'SubCategory created successfully',
      data: subCategory
    });
  } catch (error) {
    next(error);
  }
};

// Get all Subcategories available 
export const getAllSubCategories = async (req, res, next) => {
  try {
    const subCategories = await SubCategory.find().populate('categoryId', 'name');
    res.json({
      message: 'SubCategories retrieved successfully',
      count: subCategories.length,
      data: subCategories
    });
  } catch (error) {
    next(error);
  }
};

// Get Subcategories by Category ID
export const getSubCategoriesByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    const subCategories = await SubCategory.find({ categoryId });
    res.json({
      message: 'SubCategories retrieved successfully',
      count: subCategories.length,
      data: subCategories
    });
  } catch (error) {
    next(error);
  }
};

// Get Subcategory by ID
export const getSubCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const subCategory = await SubCategory.findById(id).populate('categoryId', 'name');

    if (!subCategory) {
      return res.status(404).json({ error: 'Subcategory not found' });
    }

    res.json({
      message: 'Subcategory retrieved successfully',
      data: subCategory
    });
  } catch (error) {
    next(error);
  }
};

// Get Subcategory by Name
export const getSubCategoryByName = async (req, res, next) => {
  try {
    const { name } = req.params;
    const subCategory = await SubCategory.findOne({ 
      name: { $regex: name, $options: 'i' } 
    }).populate('categoryId', 'name');

    if (!subCategory) {
      return res.status(404).json({ error: 'Subcategory not found' });
    }

    res.json({
      message: 'Subcategory retrieved successfully',
      data: subCategory
    });
  } catch (error) {
    next(error);
  }
};

// Update Subcategory
export const updateSubCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const subCategory = await SubCategory.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    }).populate('categoryId', 'name');

    if (!subCategory) {
      return res.status(404).json({ error: 'Subcategory not found' });
    }

    res.json({
      message: 'Subcategory updated successfully',
      data: subCategory
    });
  } catch (error) {
    next(error);
  }
};

