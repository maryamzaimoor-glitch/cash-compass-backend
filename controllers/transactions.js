const express = require('express')
const router = express.Router()

const Transaction = require('../models/transaction')

// get all transactions
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find({})
    res.json(transactions)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// create transaction
router.post('/', async (req, res) => {
  try {
    const transaction = await Transaction.create(req.body)
    res.json(transaction)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// get one transaction
router.get('/:transactionId', async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.transactionId)
    res.json(transaction)
  } catch (err) {
    res.status(404).json({ error: err.message })
  }
})

// update transaction
router.put('/:transactionId', async (req, res) => {
  try {
    const updatedTransaction = await Transaction.findByIdAndUpdate(
      req.params.transactionId,
      req.body,
      { new: true }
    )

    res.json(updatedTransaction)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// delete transaction
router.delete('/:transactionId', async (req, res) => {
  try {
    const deletedTransaction = await Transaction.findByIdAndDelete(req.params.transactionId)
    res.json(deletedTransaction)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router