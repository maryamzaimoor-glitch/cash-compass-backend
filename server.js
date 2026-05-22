const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const logger = require('morgan');
const authRouter = require('./controllers/auth.routes');
const verifyToken = require('./middleware/verify-token');
const accountsRouter = require('./controllers/accounts')
const transactionsRouter = require('./controllers/transactions')


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log(`Connected to MongoDB ${mongoose.connection.name}`)
  } catch (err) {
    console.log('MongoDB connection error:', err.message)
  }
}

connectDB()

app.use(cors());
app.use(express.json());
app.use(logger('dev'));

// Routes go here
app.use('/auth', authRouter);
app.use('/accounts', accountsRouter)
app.use('/transactions', transactionsRouter)


app.listen(3000, () => {
  console.log('The express app is ready!');
});
