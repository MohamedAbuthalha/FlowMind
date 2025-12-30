/**
 * Database connection utility
 */
const mongoose = require('mongoose')

async function connectDB() {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/flowmind'
    await mongoose.connect(uri)
    console.log('MongoDB connected')
    return true
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  }
}

function disconnectDB() {
  return mongoose.disconnect()
}

module.exports = { connectDB, disconnectDB }
