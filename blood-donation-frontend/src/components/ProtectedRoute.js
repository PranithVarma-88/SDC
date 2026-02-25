import React from 'react';
import { Navigate } from 'react-router-dom';

// ProtectedRoute: checks for `user` in localStorage and optional requiredRole
export default function ProtectedRoute({ children, requiredRole }){
  try{
    const raw = localStorage.getItem('user');
    if (!raw) return <Navigate to="/signin" replace />;
    const user = JSON.parse(raw);
    if (requiredRole && user.role !== requiredRole) return <Navigate to="/" replace />;
    return children;
  }catch(e){
    return <Navigate to="/signin" replace />;
  }
}
