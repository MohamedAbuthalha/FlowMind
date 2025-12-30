const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

router.post('/register', async (req,res)=>{
  const {name,email,password} = req.body
  if(!email || !password) return res.status(400).json({error:'Missing fields'})
  try{
    const existing = await User.findOne({email})
    if(existing) return res.status(400).json({error:'User exists'})
    const hash = bcrypt.hashSync(password, 10)
    const u = await User.create({name,email,password:hash})
    res.json({id: u._id, email: u.email})
  }catch(e){res.status(500).json({error:'Server error'})}
})

router.post('/login', async (req,res)=>{
  const {email,password} = req.body
  const u = await User.findOne({email})
  if(!u) return res.status(400).json({error:'Invalid'})
  const ok = u.comparePassword(password)
  if(!ok) return res.status(400).json({error:'Invalid'})
  const token = jwt.sign({id:u._id}, process.env.JWT_SECRET || 'change-me', {expiresIn:'7d'})
  res.json({token, user: {id:u._id, name:u.name, email:u.email}})
})

module.exports = router
