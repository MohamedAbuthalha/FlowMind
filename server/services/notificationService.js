/**
 * Notification service for task events
 */

const notifications = []

const notificationService = {
  /**
   * Create a notification for a task event
   */
  createNotification: (userId, type, message, taskId) => {
    const notif = {
      id: Date.now(),
      userId,
      type, // 'blocked' | 'resolved' | 'assigned'
      message,
      taskId,
      createdAt: new Date(),
      read: false
    }
    notifications.push(notif)
    return notif
  },

  /**
   * Get unread notifications for a user
   */
  getUnread: (userId) => {
    return notifications.filter((n) => n.userId === String(userId) && !n.read)
  },

  /**
   * Mark notification as read
   */
  markAsRead: (notifId) => {
    const notif = notifications.find((n) => n.id === notifId)
    if (notif) notif.read = true
    return notif
  },

  /**
   * Emit when a task becomes blocked
   */
  taskBlocked: (userId, task) => {
    return notificationService.createNotification(
      userId,
      'blocked',
      `Task "${task.title}" is now blocked`,
      task._id
    )
  },

  /**
   * Emit when a dependency is resolved
   */
  dependencyResolved: (userId, task, dependencyTitle) => {
    return notificationService.createNotification(
      userId,
      'resolved',
      `Dependency "${dependencyTitle}" is complete. "${task.title}" can now proceed.`,
      task._id
    )
  }
}

module.exports = notificationService
