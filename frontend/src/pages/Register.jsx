import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Register = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')

   const navigate = useNavigate()

   const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const result = await axios.post("http://localhost:3000/api/auth/register", { username, email, password, role },{ withCredentials: true });
      navigate('/all-music')
    } catch (err) {
      console.error('Registration failed', err)
      alert(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Create account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Role</span>
            <div className="flex gap-4">
              <label className="inline-flex items-center">
                <input type="radio" name="role" value="user" checked={role === 'user'} onChange={() => setRole('user')} className="form-radio" />
                <span className="ml-2 text-sm text-gray-700">User</span>
              </label>
              <label className="inline-flex items-center">
                <input type="radio" name="role" value="artist" checked={role === 'artist'} onChange={() => setRole('artist')} className="form-radio" />
                <span className="ml-2 text-sm text-gray-700">Artist</span>
              </label>
            </div>
          </div>
          <button type="submit" className="w-full mt-2 py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Create account</button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">Already have an account? <Link to="/" className="text-indigo-600 hover:underline">Sign in</Link></p>
      </div>
    </div>
  )
}

export default Register