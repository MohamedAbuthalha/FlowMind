require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('../models/User')
const Task = require('../models/Task')

async function run(){
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/flowmind')
  await User.deleteMany({})
  await Task.deleteMany({})

  const pw = bcrypt.hashSync('password',10)
  const alice = await User.create({name:'Alice Johnson', email:'alice@demo.com', password: pw})
  const bob = await User.create({name:'Bob Martin', email:'bob@demo.com', password: pw})
  const carol = await User.create({name:'Carol Lee', email:'carol@demo.com', password: pw})

  const t1 = await Task.create({title:'Design API schema', description:'Define tasks and dependencies', assignee: alice._id, priority:'High', status:'In Progress'})
  const t2 = await Task.create({title:'Implement auth', description:'JWT auth endpoints', assignee: bob._id, priority:'High', dependsOn:[t1._id], status: 'Blocked'})
  const t3 = await Task.create({title:'Frontend skeleton', description:'Create pages and routes', assignee: carol._id, priority:'Medium', dependsOn:[t1._id], status:'Blocked'})
  const t4 = await Task.create({title:'E2E tests', description:'Integration tests', assignee: alice._id, priority:'Medium', dependsOn:[t2._id,t3._id], status:'Blocked'})

  console.log('Seeded demo users and tasks')
  process.exit(0)
}

run().catch(e=>{console.error(e); process.exit(1)})
