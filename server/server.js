require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const authRoutes = require('./routes/auth')
const taskRoutes = require('./routes/tasks')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req,res)=> res.json({ok:true}))
app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

const PORT = process.env.PORT || 4000
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/flowmind')
  .then(()=>{
    app.listen(PORT, ()=> console.log(`Server listening on ${PORT}`))
  }).catch(err=>{
    console.error('Mongo connect failed', err)
    process.exit(1)
  })
require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const authRoutes = require('./routes/auth')
const taskRoutes = require('./routes/tasks')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

const PORT = process.env.PORT || 4000

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/flowmind')
  .then(()=>{
    app.listen(PORT, ()=> console.log('Server running on', PORT))
  }).catch(err=>{
    console.error('Mongo connect error', err)
  })
