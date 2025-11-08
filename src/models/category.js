import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    minlength: [1, 'Name cannot be empty']
  },
  image: {
    type: String,
    validate: {
      validator: function(v) {
        return !v || /^https?:\/\/.+/.test(v); // URL validation
      },
      message: 'Invalid image URL'
    }
  },
  description: {
    type: String,
    default: ''
  },
  taxApplicability: {
    type: Boolean,
    default: false
  },
  tax: {
    type: Number,
    default: 0,
    validate: {
      validator: function(v) {
        return v >= 0;
      },
      message: 'Tax cannot be negative'
    }
  },
  taxType: {
    type: String,
    default: 'percentage' // 'percentage' or 'fixed'
  }
}, { timestamps: true });

export default mongoose.model('Category', categorySchema);
