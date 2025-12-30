const mongoose = require('mongoose')

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  priority: { type: String, enum: ['Low','Medium','High'], default: 'Medium' },
  status: { type: String, enum: ['Blocked','In Progress','Completed'], default: 'Blocked' },
  dependsOn: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task' }],
  dueDate: Date
}, { timestamps: true })

module.exports = mongoose.model('Task', TaskSchema)
