import React, { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const AllMusic = () => {
const [musics, setMusics] = useState([])
const navigate = useNavigate()
const currentAudioRef = useRef(null)

 const handleLogout = async () => {
    try {
      await axios.post('http://localhost:3000/api/auth/logout', {}, { withCredentials: true });
      navigate('/');
    } catch (err) {
      console.error('Logout failed', err);
      alert('Logout failed');
    }
 }

 const copyId = async (id) => {
    try {
      await navigator.clipboard.writeText(id);
      alert('Copied ID to clipboard');
    } catch (err) {
      console.error('Copy failed', err);
      alert('Copy failed');
    }
 }

 const fetchMusics = async () => {
    try {
        const result = await axios.get("http://localhost:3000/api/music/get-music");
        setMusics(result.data.allMusics);
    } catch (error) {
        console.error("Error fetching music:", error);
    }
   }

const handlePlay = (e) => {
    const target = e.target
    if (currentAudioRef.current && currentAudioRef.current !== target) {
      try { currentAudioRef.current.pause() } catch (err) {}
    }
    currentAudioRef.current = target
  }

const handlePause = (e) => {
    if (currentAudioRef.current === e.target) currentAudioRef.current = null
  }

useEffect(()=>{
  fetchMusics();
},[]);

  const handleCreateClick = () => {
    alert('Disclaimer: Only artists can post music')
    navigate('/create-music')
  }


  useEffect(() => {
    return () => { if (currentAudioRef.current) currentAudioRef.current.pause() }
  }, [])

  return (
    <div className="min-h-screen py-12 px-4 bg-[#042917] text-[#eefcf3]">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">All Music</h1>
            <p className="text-green-200 mt-1">Discover tracks from your favorite artists</p>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/all-albums')} className="px-4 py-2 bg-emerald-600/80 text-white rounded-lg">All Albums</button>
            <button
              onClick={handleCreateClick}
              className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-emerald-500 to-emerald-400 hover:from-emerald-600 hover:to-emerald-500 text-white rounded-lg shadow-sm transition transform hover:-translate-y-0.5"
            >
              Create Music
            </button>
            <button onClick={handleLogout} className="px-4 py-2 bg-red-600/80 text-white rounded-lg">Logout</button>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {musics.map((m) => (
            <article key={m._id} className=" bg-linear-to-br from-green-800/90 via-green-700/90 to-green-900/90 p-4 rounded-2xl shadow-lg border border-white/5">
              <div className="flex flex-col gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-white">{m.title}</h2>
                  <div className="text-sm text-green-200">{m.artist?.username || 'Unknown'}</div>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="text-xs text-green-300 break-all">{m._id}</div>
                    <button onClick={() => copyId(m._id)} className="text-xs px-2 py-1 bg-emerald-600/80 rounded-md hover:bg-emerald-500">Copy ID</button>
                  </div>
                </div>

                <div className="mt-2">
                 <audio src={m.url} controls onPlay={handlePlay} onPause={handlePause} className="w-full rounded-md" />
                </div>

                <div className="flex justify-between items-center text-sm text-green-200">
                  <span></span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllMusic