// Protected route component
import React from 'react'
import { Navigate } from 'react-router-dom'
import authService from '../services/authService'

export default function ProtectedRoute({ element }) {
  return authService.isAuthenticated() ? element : <Navigate to="/login" />
}
