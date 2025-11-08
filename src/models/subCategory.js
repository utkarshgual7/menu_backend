import mongoose from 'mongoose';
import Category from './Category.js';

const subCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'SubCategory name is required'],
    trim: true,
    minlength: [1, 'Name cannot be empty']
  },
  image: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category ID is required']
  },
  taxApplicability: {
    type: Boolean,
    default: null // null means inherit from category
  },
  tax: {
    type: Number,
    default: null, // null means inherit from category
    validate: {
      validator: function(v) {
        return v === null || v >= 0;
      },
      message: 'Tax cannot be negative'
    }
  }
}, { timestamps: true });

// Pre-save hook to inherit tax from category if not specified
subCategorySchema.pre('save', async function(next) {
  if (this.taxApplicability === null || this.tax === null) {
    const category = await Category.findById(this.categoryId);
    if (category) {
      if (this.taxApplicability === null) {
        this.taxApplicability = category.taxApplicability;
      }
      if (this.tax === null) {
        this.tax = category.tax;
      }
    }
  }
  next();
});

export default mongoose.model('SubCategory', subCategorySchema);
