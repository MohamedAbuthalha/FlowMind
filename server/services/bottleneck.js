const Task = require('../models/Task')
const User = require('../models/User')

async function analyze(){
  // Get all tasks with their dependents
  const tasks = await Task.find().populate('assignee').lean()

  // Build map of dependencies -> dependents
  const dependentsMap = {}
  tasks.forEach(t=>{
    (t.dependsOn||[]).forEach(depId=>{
      const key = String(depId)
      dependentsMap[key] = dependentsMap[key] || []
      dependentsMap[key].push(t)
    })
  })

  const scores = tasks.map(t=>{
    const direct = (dependentsMap[String(t._id)]||[]).length
    const priorityWeight = t.priority === 'High' ? 2 : (t.priority === 'Medium'?1:0.5)
    const score = direct * priorityWeight
    return { task: t, score, direct }
  }).sort((a,b)=>b.score-a.score)

  const topTasks = scores.slice(0,3).map(s=>({
    id: s.task._id,
    title: s.task.title,
    score: s.score,
    direct: s.direct
  }))

  // Top blocking users (owners of tasks that block others)
  const userScores = {}
  topTasks.forEach(t=>{
    const owner = tasks.find(x=>String(x._id)===String(t.id)).assignee
    if(owner){
      userScores[owner._id] = (userScores[owner._id]||0) + t.score
    }
  })
  const topUsers = Object.entries(userScores).map(([id,score])=>({id,score})).sort((a,b)=>b.score-a.score).slice(0,3)

  const userDetails = await User.find({_id: {$in: topUsers.map(u=>u.id)}}).lean()

  return { topTasks, topUsers: topUsers.map(u=>({ ...u, user: userDetails.find(d=>String(d._id)===String(u.id)) })) }
}

module.exports = { analyze }
