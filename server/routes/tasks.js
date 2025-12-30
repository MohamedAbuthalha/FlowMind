const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const Task = require('../models/Task')
const { analyze } = require('../services/bottleneck')

// Create task
router.post('/', auth, async (req,res)=>{
  const body = req.body
  try{
    // Create new task
    const t = await Task.create(body)
    // Validate dependencies
    const populated = await Task.findById(t._id).populate('dependsOn').populate('assignee')
    // Recompute status: blocked if any dep incomplete
    const blocked = (populated.dependsOn || []).some(d=>d.status!=='Completed')
    if(blocked){
      populated.status = 'Blocked'
      await populated.save()
    }
    res.json(populated)
  }catch(e){res.status(500).json({error:'Server'})}
})

// Get all tasks
router.get('/', auth, async (req,res)=>{
  const tasks = await Task.find().populate('assignee').lean()
  // Mark blocked if dependencies incomplete
  const map = {}
  tasks.forEach(t=>map[String(t._id)] = t)
  const out = tasks.map(t=>{
    const blocked = (t.dependsOn||[]).some(did => {
      const dep = map[String(did)]
      return dep && dep.status !== 'Completed'
    })
    return {...t, status: blocked? 'Blocked': t.status}
  })
  res.json(out)
})

// Update task
router.put('/:id', auth, async (req,res)=>{
  const id = req.params.id
  try{
    const t = await Task.findByIdAndUpdate(id, req.body, {new:true}).populate('assignee').populate('dependsOn')
    // if moving to In Progress - ensure dependencies completed
    if(t.status === 'In Progress'){
      const blocked = (t.dependsOn||[]).some(d=>d.status !== 'Completed')
      if(blocked) return res.status(400).json({error:'Dependencies incomplete'})
    }
    // auto-mark Blocked
    if((t.dependsOn||[]).some(d=>d.status !== 'Completed')){
      t.status = 'Blocked'
      await t.save()
    }
    res.json(t)
  }catch(e){res.status(500).json({error:'Server'})}
})

// Delete
router.delete('/:id', auth, async (req,res)=>{
  await Task.findByIdAndDelete(req.params.id)
  res.json({ok:true})
})

// Bottleneck analytics
router.get('/bottlenecks', auth, async (req,res)=>{
  try{
    const data = await analyze()
    res.json(data)
  }catch(e){res.status(500).json({error:'Server analysis failed'})}
})

module.exports = router
