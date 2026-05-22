const mongoose = require('mongoose')

const accountSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  accountType: {
    type: String,
    enum: ['personal', 'business'],
    required: true
  },

  balance: {
    type: Number,
    default: 0
  },

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  category: {
  type: String
},

notes: {
  type: String
}

}, {
  timestamps: true
})

module.exports = mongoose.model('Account', accountSchema)