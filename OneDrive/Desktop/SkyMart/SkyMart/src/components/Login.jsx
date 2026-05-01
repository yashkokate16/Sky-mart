import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AppContext'
import { toast } from 'react-toastify'

const Login = () => {
  let { setLoggedInUsers, registeredUsers } = useContext(AuthContext)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onChange' })

  let HandleFormSubmit = (data) => {
    let user = registeredUsers.find(
      (elem) => elem.email === data.email && elem.password === data.password
    )
    if (!user) {
      toast.error('Invalid email or password. Please try again.')
      reset()
      return
    }
    setLoggedInUsers(user)
    localStorage.setItem('logged user', JSON.stringify(user))
    toast.success('Login successful! Welcome back.')
    reset()
    navigate('/dashboard')
  }



  


  return (
    <div className="w-full max-w-md rounded-2xl border border-white/50 bg-white/80 p-8 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Welcome back</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Sign in</h1>
        <p className="mt-2 text-sm text-slate-600">Use your email and password to continue.</p>
      </div>

      <form onSubmit={handleSubmit(HandleFormSubmit)} className="space-y-5">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            {...register('email', { required: 'Email is required' })}
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          {errors.email && <p className="mt-1.5 text-xs text-rose-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            {...register('password', { required: 'Password is required' })}
            id="password"
            type="password"
            placeholder="Enter your password"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          {errors.password && <p className="mt-1.5 text-xs text-rose-600">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Sign in
        </button>

        <Link
          to="/register"
          className="block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Not a user? Create one
        </Link>
      </form>
    </div>
  )
}

export default Login
