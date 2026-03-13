import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import AllMusic from './pages/AllMusic'
import CreateMusic from './pages/CreateMusic'
import CreateAlbum from './pages/CreateAlbum'
import AllAlbums from './pages/AllAlbums'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/all-music" element={<AllMusic />} />
        <Route path="/create-music" element={<CreateMusic />} />
        <Route path="/create-album" element={<CreateAlbum />} />
        <Route path="/all-albums" element={<AllAlbums />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </Router>
  )
}

export default App