import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const AllAlbums = () => {
  const [albums, setAlbums] = useState([])
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:3000/api/auth/logout', {}, { withCredentials: true });
      navigate('/');
    } catch (err) {
      console.error('Logout failed', err);
      alert('Logout failed');
    }
  }

  const fetchAlbums = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/music/get-albums')
      setAlbums(res.data.allAlbums)
    } catch (err) {
      console.error('Error fetching albums:', err.message)
    }
  }

  useEffect(() => { fetchAlbums() }, [])

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      alert('Copied to clipboard')
    } catch (err) {
      console.error('Copy failed', err)
      alert('Copy failed')
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 bg-[#042917] text-[#eefcf3]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">All Albums</h1>
            <p className="text-green-200 mt-1">Browse albums created by artists</p>
          </div>

          <div className="flex gap-3">
            <button onClick={() => navigate('/all-music')} className="px-4 py-2 bg-emerald-600/80 text-white rounded-lg">Back to Music</button>
            <button onClick={() => navigate('/create-album')} className="px-4 py-2 bg-linear-to-r from-emerald-500 to-emerald-400 text-white rounded-lg">Create Album</button>
            <button onClick={handleLogout} className="px-4 py-2 bg-red-600/80 text-white rounded-lg">Logout</button>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a) => (
            <article key={a._id} className="bg-linear-to-br from-green-800/90 via-green-700/90 to-green-900/90 p-4 rounded-2xl shadow-lg border border-white/5">
              <div className="flex flex-col gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-white">{a.title}</h2>
                  <div className="text-sm text-green-200">{a.artist?.username || 'Unknown'}</div>
                </div>

                <div className="text-sm text-green-200">
                  <div className="flex items-center gap-2 mt-1">
                    <div className="text-xs text-green-300 break-all">Album ID: {a._id}</div>
                    <button onClick={() => copyToClipboard(a._id)} className="text-xs px-2 py-1 bg-emerald-600/80 rounded-md">Copy ID</button>
                  </div>
                  <div className="mt-3">
                    <div className="text-sm font-medium">Tracks</div>
                    <ul className="mt-2 space-y-1 text-xs text-green-200">
                      {Array.isArray(a.musics) && a.musics.length > 0 ? (
                        a.musics.map((mId) => (
                          <li key={mId} className="flex items-center justify-between">
                            <span className="truncate max-w-xs">{mId}</span>
                            <button onClick={() => copyToClipboard(mId)} className="text-xs px-2 py-1 bg-emerald-600/80 rounded-md">Copy</button>
                          </li>
                        ))
                      ) : (
                        <li className="text-xs text-emerald-200">No tracks</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllAlbums
