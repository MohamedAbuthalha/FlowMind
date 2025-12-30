const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  avatar: String,
  role: { type: String, default: 'member' }
}, { timestamps: true })

UserSchema.methods.comparePassword = function(p){
  return bcrypt.compareSync(p, this.password)
}

module.exports = mongoose.model('User', UserSchema)
