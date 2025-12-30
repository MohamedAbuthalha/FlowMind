/**
 * Backend dependency validation logic
 */

/**
 * Check if a task can transition to "In Progress" status
 */
async function canTransitionToInProgress(taskId, Task) {
  const task = await Task.findById(taskId).populate('dependsOn')
  if (!task) return false

  // Check if all dependencies are completed
  const allComplete = (task.dependsOn || []).every((dep) => dep.status === 'Completed')
  return allComplete
}

/**
 * Auto-update task status based on dependencies
 */
async function autoUpdateStatus(taskId, Task) {
  const task = await Task.findById(taskId).populate('dependsOn')
  if (!task) return

  const hasPendingDeps = (task.dependsOn || []).some((dep) => dep.status !== 'Completed')

  if (hasPendingDeps && task.status !== 'Completed') {
    task.status = 'Blocked'
    await task.save()
  }
}

/**
 * Get all tasks transitively blocked by a given task
 */
async function getTransitiveBlockees(taskId, Task) {
  const visited = new Set()
  const queue = [taskId]

  while (queue.length > 0) {
    const current = queue.shift()
    if (visited.has(String(current))) continue

    visited.add(String(current))

    const dependents = await Task.find({ dependsOn: current })
    dependents.forEach((d) => {
      if (!visited.has(String(d._id))) {
        queue.push(d._id)
      }
    })
  }

  visited.delete(String(taskId))
  return Array.from(visited)
}

module.exports = {
  canTransitionToInProgress,
  autoUpdateStatus,
  getTransitiveBlockees
}
