const express = require('express')
const router = express.Router()

const Account = require('../models/account')

// get all accounts
router.get('/', async (req, res) => {
  try {
    const accounts = await Account.find({})
    res.json(accounts)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// create account
router.post('/', async (req, res) => {
  try {
    const account = await Account.create(req.body)
    res.json(account)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// get one account
router.get('/:accountId', async (req, res) => {
  try {
    const account = await Account.findById(req.params.accountId)
    res.json(account)
  } catch (err) {
    res.status(404).json({ error: err.message })
  }
})

// update account
router.put('/:accountId', async (req, res) => {
  try {
    const updatedAccount = await Account.findByIdAndUpdate(
      req.params.accountId,
      req.body,
      { new: true }
    )

    res.json(updatedAccount)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// delete account
router.delete('/:accountId', async (req, res) => {
  try {
    const deletedAccount = await Account.findByIdAndDelete(req.params.accountId)
    res.json(deletedAccount)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router