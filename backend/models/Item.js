const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  category: {
    type: String,
    required: true,
    enum: ['wet', 'dry', 'recyclable']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Item', itemSchema);
