// ============================================================
//  App.jsx — Root App with React Router DOM
//  Demonstrates: Routes, Route, BrowserRouter (in main.jsx),
//               Context Provider wrapping entire app
// ============================================================

import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { StyleProvider } from './context/StyleContext'
import Navbar from './components/Navbar'
import Home    from './pages/Home'
import Closet  from './pages/Closet'
import Outfits from './pages/Outfits'
import Saved   from './pages/Saved'
import Profile from './pages/Profile'

// 404 page
function NotFound() {
  return (
    <main className="page-wrapper">
      <div className="container" style={{
        paddingTop: '6rem',
        textAlign: 'center',
        animation: 'fadeUp 0.5s ease',
      }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '6rem',
          color: 'var(--beige-soft)',
          lineHeight: '1',
          marginBottom: '1rem',
        }}>
          404
        </p>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: '300',
          color: 'var(--brown-deep)',
          marginBottom: '0.5rem',
        }}>
          Page not found
        </h2>
        <p style={{ color: 'var(--taupe)' }}>
          Even the best-dressed pages get lost sometimes.
        </p>
      </div>
    </main>
  )
}

export default function App() {
  return (
    // StyleProvider wraps everything — Context API pattern
    <StyleProvider>
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />}    />
        <Route path="/closet"  element={<Closet />}  />
        <Route path="/outfits" element={<Outfits />} />
        <Route path="/saved"   element={<Saved />}   />
        <Route path="/profile" element={<Profile />} />
        <Route path="*"        element={<NotFound />}/>
      </Routes>
    </StyleProvider>
  )
}
