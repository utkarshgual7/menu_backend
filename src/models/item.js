import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Item name is required'],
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
    ref: 'Category'
  },
  subCategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SubCategory'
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
  baseAmount: {
    type: Number,
    required: [true, 'Base amount is required'],
    validate: {
      validator: function(v) {
        return v >= 0;
      },
      message: 'Base amount cannot be negative'
    }
  },
  discount: {
    type: Number,
    default: 0,
    validate: {
      validator: function(v) {
        return v >= 0;
      },
      message: 'Discount cannot be negative'
    }
  },
  totalAmount: {
    type: Number
  }
}, { timestamps: true });

// Pre-save hook to calculate total amount
itemSchema.pre('save', function(next) {
  this.totalAmount = this.baseAmount - this.discount;
  next();
});

// Virtual for formatted total including tax
itemSchema.virtual('finalAmount').get(function() {
  let amount = this.totalAmount;
  if (this.taxApplicability && this.tax) {
    amount += (amount * this.tax) / 100; // Assuming tax is percentage
  }
  return Math.round(amount * 100) / 100;
});

export default mongoose.model('Item', itemSchema);
