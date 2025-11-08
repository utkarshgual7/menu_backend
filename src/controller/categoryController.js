import Category from '../models/Category.js';
// Controller for category routes

// to create a new category
export const createCategory = async (req, res, next) => {
  try {
    const { name, image, description, taxApplicability, tax, taxType } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Category name is required' });
    }
// execute create category on Category model 
    const category = await Category.create({
      name,
      image,
      description,
      taxApplicability,
      tax,
      taxType
    });

    res.status(201).json({
      message: 'Category created successfully',
      data: category
    });
    // returns 201 Created status code with category data
  } catch (error) {
    next(error);
  }
};

// Get All Categories used for fetching all categories from the database  
export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.json({
      message: 'Categories retrieved successfully',
      count: categories.length,
      data: categories
    });
  } catch (error) {
    next(error);
  }
};

// Get Category by ID used for fetching a category by its id
export const getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    // execute findById on Category model with id parameter and return category if found

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({
      message: 'Category retrieved successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
};

// Get Category by Name
export const getCategoryByName = async (req, res, next) => {
  try {
    const { name } = req.params;
    const category = await Category.findOne({ name: { $regex: name, $options: 'i' } });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({
      message: 'Category retrieved successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
};

// Update Category used for updating a category by its id
export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const category = await Category.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({
      message: 'Category updated successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
};
