import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const CreateAlbum = () => {
  const navigate = useNavigate();
  const [musicsInput, setMusicsInput] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const musics = musicsInput.split(',').map(s => s.trim()).filter(Boolean);
    try {
      await axios.post('http://localhost:3000/api/music/create-album', { title, musics }, { withCredentials: true });
      navigate('/all-music');
    } catch (err) {
      console.error('Error creating album:', err.message);
      alert('Failed to create album');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-900 via-emerald-800 to-emerald-700 text-white p-6">
      <div className="w-full max-w-xl bg-white/5 backdrop-blur-sm rounded-2xl shadow-lg border border-white/5 p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Create Album</h2>
          <Link to="/all-albums" className="text-sm text-emerald-100 hover:underline">Back</Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-emerald-100 mb-2">Album Title</label>
            <input
              name='title'
              type="text"
              placeholder="Album title"
              required
              className="w-full px-4 py-2 rounded-lg bg-white/6 border border-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-emerald-100 mb-2">Music IDs (comma separated)</label>
            <input
              value={musicsInput}
              onChange={(e) => setMusicsInput(e.target.value)}
              placeholder="e.g. id1, id2, id3"
              className="w-full px-4 py-2 rounded-lg bg-white/6 border border-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
            <p className="text-xs text-emerald-200 mt-2">Provide existing music IDs created earlier, separated by commas.</p>
          </div>

          <div className="flex items-center gap-4">
            <button type="submit" className="px-5 py-2 rounded-lg bg-linear-to-r from-emerald-500 to-emerald-400 text-white font-medium hover:from-emerald-600">Create Album</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateAlbum
