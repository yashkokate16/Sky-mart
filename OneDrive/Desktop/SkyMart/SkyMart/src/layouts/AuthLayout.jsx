import React from 'react'
import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gradient  from-slate-100 via-white to-indigo-100 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] items-center justify-center">
        <Outlet />
      </div>
    </div>
  )
}

export default AuthLayout
