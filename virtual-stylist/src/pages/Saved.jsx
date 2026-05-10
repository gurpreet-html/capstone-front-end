// ============================================================
//  pages/Saved.jsx — Saved Outfit Collection
// ============================================================

import React from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, ArrowRight, Trash2 } from 'lucide-react'
import { useStyle } from '../context/StyleContext'

export default function Saved() {
  const { savedOutfits, saveOutfit } = useStyle()

  if (savedOutfits.length === 0) {
    return (
      <main className="page-wrapper">
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
          <div style={{ textAlign: 'center', paddingTop: '4rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔖</div>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              fontWeight: '300',
              color: 'var(--brown-deep)',
              marginBottom: '0.75rem',
              textShadow: 'var(--shadow-text)',
            }}>
              Nothing saved yet
            </h1>
            <p style={{ color: 'var(--taupe)', marginBottom: '2rem', fontSize: '0.9rem' }}>
              Bookmark outfits you love from the recommendations page.
            </p>
            <Link to="/outfits" className="btn-primary" style={{ textDecoration: 'none' }}>
              Browse Outfits <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="page-wrapper">
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>

        {/* Header */}
        <div style={{
          marginBottom: '2.5rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid var(--beige-border)',
          animation: 'fadeUp 0.5s ease',
        }}>
          <p style={{
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--taupe)',
            marginBottom: '6px',
          }}>
            Your Collection
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.5rem',
            fontWeight: '300',
            color: 'var(--brown-deep)',
            textShadow: 'var(--shadow-text)',
          }}>
            Saved Looks
          </h1>
          <p style={{ color: 'var(--taupe)', fontSize: '0.85rem', marginTop: '6px' }}>
            {savedOutfits.length} {savedOutfits.length === 1 ? 'outfit' : 'outfits'} in your collection
          </p>
        </div>

        {/* Saved grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {savedOutfits.map((outfit, i) => (
            <div
              key={outfit.id}
              className="card"
              style={{
                overflow: 'hidden',
                animation: `fadeUp 0.5s ease ${i * 0.1}s both`,
              }}
            >
              {/* Visual */}
              <div style={{
                background: outfit.imageGradient,
                height: '160px',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '1rem',
                justifyContent: 'space-between',
                position: 'relative',
              }}>
                {/* Saved badge */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  background: 'rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(4px)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '0.65rem',
                  color: 'var(--brown-deep)',
                  letterSpacing: '0.06em',
                }}>
                  <Bookmark size={10} fill="var(--brown-deep)" />
                  Saved {outfit.savedAt}
                </div>

                {/* Remove button */}
                <button
                  onClick={() => saveOutfit(outfit)}
                  title="Remove from saved"
                  style={{
                    width: '30px', height: '30px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.7)',
                    border: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <Trash2 size={12} color="var(--taupe)" />
                </button>
              </div>

              {/* Body */}
              <div style={{ padding: '1.25rem' }}>
                <p style={{
                  fontSize: '0.65rem', letterSpacing: '0.1em',
                  textTransform: 'uppercase', color: 'var(--taupe)', marginBottom: '5px',
                }}>
                  {outfit.occasion}
                </p>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontSize: '1.1rem',
                  fontWeight: '400', color: 'var(--brown-deep)', marginBottom: '8px',
                  textShadow: 'var(--shadow-text)',
                }}>
                  {outfit.name}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--taupe)', marginBottom: '1rem' }}>
                  {outfit.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {outfit.tags.map((t, j) => (
                    <span key={j} style={{
                      fontSize: '0.65rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-gold)',
                    }}>
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}
