const jwt = require('jsonwebtoken')
const User = require('../models/User')

module.exports = async function(req,res,next){
  const header = req.headers.authorization
  if(!header) return res.status(401).json({error:'Missing auth'})
  const token = header.split(' ')[1]
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'change-me')
    req.user = await User.findById(decoded.id).select('-password')
    next()
  }catch(e){
    return res.status(401).json({error:'Invalid token'})
  }
}
