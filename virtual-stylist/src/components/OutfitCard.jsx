// ============================================================
//  OutfitCard.jsx — Reusable outfit display card
//  Demonstrates: Props, conditional styling, event handlers
// ============================================================

import React from 'react'
import { Heart, Bookmark, Tag, Zap } from 'lucide-react'
import { useStyle } from '../context/StyleContext'

export default function OutfitCard({ outfit, featured = false, showScore = false }) {
  const { saveOutfit, isOutfitSaved } = useStyle()
  const saved = isOutfitSaved(outfit.id)

  return (
    <div
      className="card"
      style={{
        overflow: 'hidden',
        animation: 'fadeUp 0.5s ease forwards',
        border: featured ? '1px solid var(--accent-warm)' : '1px solid var(--beige-border)',
      }}
    >
      {/* ── Visual Header ── */}
      <div style={{
        background: outfit.imageGradient,
        height: featured ? '200px' : '160px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        padding: '1.5rem',
      }}>

        {/* Featured / AI badge */}
        {featured && (
          <div style={{
            position: 'absolute',
            top: '12px', left: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'var(--brown-deep)',
            color: 'var(--cream)',
            padding: '4px 10px',
            borderRadius: '12px',
            fontSize: '0.62rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontWeight: '500',
          }}>
            <Zap size={10} fill="currentColor" />
            AI Pick
          </div>
        )}

        {/* Save button */}
        <button
          onClick={() => saveOutfit(outfit)}
          style={{
            position: 'absolute',
            top: '12px', right: '12px',
            width: '34px', height: '34px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(255,255,255,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
          }}
          title={saved ? 'Remove from saved' : 'Save outfit'}
        >
          <Bookmark
            size={14}
            fill={saved ? 'var(--brown-deep)' : 'none'}
            color="var(--brown-deep)"
          />
        </button>

        {/* Color story pill */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          background: 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(6px)',
          padding: '4px 12px',
          borderRadius: '12px',
          fontSize: '0.68rem',
          color: 'var(--brown-deep)',
          letterSpacing: '0.05em',
        }}>
          {outfit.colorStory}
        </div>

        {/* Score indicator if shown */}
        {showScore && outfit.score && (
          <div style={{
            position: 'absolute',
            bottom: '12px', right: '12px',
            background: 'rgba(74,55,40,0.1)',
            backdropFilter: 'blur(6px)',
            padding: '4px 10px',
            borderRadius: '12px',
            fontSize: '0.65rem',
            color: 'var(--brown-deep)',
          }}>
            Match: {Math.min(outfit.score, 100)}%
          </div>
        )}
      </div>

      {/* ── Card Body ── */}
      <div style={{ padding: '1.25rem' }}>

        {/* Occasion label */}
        <p style={{
          fontSize: '0.65rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--taupe)',
          marginBottom: '6px',
        }}>
          {outfit.occasion}
        </p>

        {/* Outfit name */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: featured ? '1.2rem' : '1rem',
          fontWeight: '400',
          color: 'var(--brown-deep)',
          marginBottom: '8px',
          lineHeight: '1.3',
          textShadow: 'var(--shadow-text)',
        }}>
          {outfit.name}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: '0.8rem',
          color: 'var(--taupe)',
          marginBottom: '1rem',
          lineHeight: '1.5',
        }}>
          {outfit.description}
        </p>

        {/* Pieces list */}
        <div style={{ marginBottom: '1rem' }}>
          <p style={{
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--taupe)',
            marginBottom: '8px',
          }}>
            Key Pieces
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {outfit.pieces.map((piece, i) => (
              <span key={i} className="tag">{piece}</span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '0.75rem', borderTop: '1px solid var(--beige-border)' }}>
          {outfit.tags.map((tag, i) => (
            <span key={i} style={{
              fontSize: '0.65rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--accent-gold)',
              fontWeight: '500',
            }}>
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
