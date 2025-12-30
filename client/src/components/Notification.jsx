// Notification component
import React from 'react'
import { motion } from 'framer-motion'

export default function Notification({ message, type = 'info', onClose }) {
  return (
    <motion.div
      className={`fixed top-4 right-4 p-4 rounded-lg text-white shadow-lg ${
        type === 'error'
          ? 'bg-red-500'
          : type === 'success'
          ? 'bg-green-500'
          : 'bg-blue-500'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      onAnimationComplete={() => setTimeout(onClose, 3000)}
    >
      {message}
    </motion.div>
  )
}
