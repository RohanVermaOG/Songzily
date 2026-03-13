import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const CreateMusic = () => {
const navigate = useNavigate();
  const [fileName, setFileName] = useState('No file chosen');

  const handleSubmit = async (e) => {
    e.preventDefault();
     const formData = new FormData(e.target);
     try {
      alert("Uploading music, please wait...");
          const result = await axios.post("http://localhost:3000/api/music/create-music", formData ,{ 
               withCredentials:true,
          });
        console.log('Music upload response:', result.data);
        navigate('/all-music');
     } catch (error) {
        console.error("Error uploading music:", error.message);
     }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-900 via-emerald-800 to-emerald-700 text-white p-6">
      <div className="w-full max-w-xl bg-white/5 backdrop-blur-sm rounded-2xl shadow-lg border border-white/5 p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Upload Track</h2>
          <Link to="/" className="text-sm text-emerald-100 hover:underline">Back</Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-emerald-100 mb-2">Title</label>
            <input
            name='title'
              type="text"  
              placeholder="Track title"
              required
              className="w-full px-4 py-2 rounded-lg bg-white/6 border border-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-emerald-100 mb-2">Audio file</label>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                name='music'
                type="file"
                accept="audio/*"
                className="sr-only"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || 'No file chosen')}
              />
              <span className="inline-block px-4 py-2 bg-linear-to-r from-emerald-600 to-emerald-400 rounded-lg text-white hover:opacity-95">Choose file</span>
              <span className="ml-3 text-sm text-emerald-100">{fileName}</span>
            </label>
          </div>

          <div className="flex items-center gap-4">
            <button type="submit" className="px-5 py-2 rounded-lg bg-linear-to-r from-emerald-500 to-emerald-400 text-white font-medium hover:from-emerald-600">Upload</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateMusic