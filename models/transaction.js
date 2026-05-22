const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  amount: {
    type: Number,
    required: true
  },

  type: {
    type: String,
    enum: ['income', 'expense'],
    required: true
  },

  accountType: {
    type: String,
    enum: ['personal', 'business'],
    required: true
  },

  category: {
    type: String,
    required: true
  },

  date: {
  type: Date,
  required: true,
  default: Date.now
},

  notes: {
    type: String
  },

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
  
}, {
  timestamps: true
})

module.exports = mongoose.model('Transaction', transactionSchema)