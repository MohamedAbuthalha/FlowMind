/**
 * Utility to check if a task is blocked based on dependencies
 */
export function isTaskBlocked(task, allTasks) {
  if (!task.dependsOn || task.dependsOn.length === 0) {
    return false
  }
  
  return task.dependsOn.some((depId) => {
    const dep = allTasks.find((t) => (t._id || t.id) === depId)
    return dep && dep.status !== 'Completed'
  })
}

/**
 * Compute Block Impact Score for a task
 */
export function computeBlockScore(task, allTasks) {
  const dependents = allTasks.filter((t) =>
    (t.dependsOn || []).includes(task._id || task.id)
  )
  
  const directCount = dependents.length
  const priorityWeight =
    task.priority === 'High' ? 2 : task.priority === 'Medium' ? 1 : 0.5
  
  return directCount * priorityWeight
}

/**
 * Get all tasks that would be blocked if this task fails
 */
export function getTransitiveDependents(taskId, allTasks) {
  const queue = [taskId]
  const visited = new Set()
  
  while (queue.length > 0) {
    const current = queue.shift()
    if (visited.has(current)) continue
    
    visited.add(current)
    const dependents = allTasks.filter((t) =>
      (t.dependsOn || []).includes(current)
    )
    
    dependents.forEach((d) => {
      if (!visited.has(d._id || d.id)) {
        queue.push(d._id || d.id)
      }
    })
  }
  
  visited.delete(taskId)
  return Array.from(visited)
}
