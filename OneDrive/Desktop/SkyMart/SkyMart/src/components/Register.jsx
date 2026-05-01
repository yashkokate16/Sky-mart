import React from 'react'
import { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AppContext'

const isStrongPassword = (value) => {
  return (
    value.length >= 8 &&
    /[A-Z]/.test(value) &&
    /[a-z]/.test(value) &&
    /[0-9]/.test(value) &&
    /[^A-Za-z0-9]/.test(value)
  )
}

const Register = () => {
  const { registeredUsers, setRegisteredUsers } = useContext(AuthContext)


  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm({ mode: 'onChange' })

  const passwordValue = watch('password', '')
  const passwordChecks = [
    { label: 'At least 8 characters', passed: passwordValue.length >= 8 },
    { label: 'One uppercase letter', passed: /[A-Z]/.test(passwordValue) },
    { label: 'One lowercase letter', passed: /[a-z]/.test(passwordValue) },
    { label: 'One number', passed: /[0-9]/.test(passwordValue) },
    { label: 'One special character', passed: /[^A-Za-z0-9]/.test(passwordValue) },
  ]

  let HandleFormSubmit = (data) => {
    let newUser = [...registeredUsers, data]
    setRegisteredUsers(newUser)
    localStorage.setItem('reg user', JSON.stringify(newUser))
    toast.success('Registration successful! Please login to continue.')
    reset()
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/50 bg-white/80 p-8 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Create account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Register</h1>
        <p className="mt-2 text-sm text-slate-600">Fill in your details to get started.</p>
      </div>

      <form onSubmit={handleSubmit(HandleFormSubmit)} className="space-y-5">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
            Name
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            id="name"
            type="text"
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          {errors.name && <p className="mt-1.5 text-xs text-rose-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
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
            {...register('password', {
              required: 'Password is required',
              validate: (value) =>
                isStrongPassword(value) ||
                'Use 8+ chars with uppercase, lowercase, number, and special character',
            })}
            id="password"
            type="password"
            placeholder="Create a password"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          <div className="mt-2 grid grid-cols-1 gap-1 text-xs">
            {passwordChecks.map((rule) => (
              <p key={rule.label} className={rule.passed ? 'text-emerald-600' : 'text-slate-500'}>
                {rule.passed ? '[OK]' : '[ ]'} {rule.label}
              </p>
            ))}
          </div>
          {errors.password && <p className="mt-1.5 text-xs text-rose-600">{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-slate-700">
            Confirm password
          </label>
          <input
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === passwordValue || 'Passwords do not match',
            })}
            id="confirmPassword"
            type="password"
            placeholder="Re-enter your password"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          {errors.confirmPassword && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.confirmPassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Create account
        </button>

        <Link
          to="/"
          className="block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Already registered? Sign in
        </Link>
      </form>
    </div>
  )
}

export default Register
