// ============================================================
//  WardrobeItem.jsx — Individual wardrobe item card
//  Demonstrates: Props, event handling, conditional render
// ============================================================

import React from 'react'
import { Heart, Trash2 } from 'lucide-react'
import { useStyle } from '../context/StyleContext'

export default function WardrobeItem({ item }) {
  const { dispatch } = useStyle()

  function handleFavourite() {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: item.id })
  }

  function handleDelete() {
    if (window.confirm(`Remove "${item.name}" from your closet?`)) {
      dispatch({ type: 'REMOVE_ITEM', payload: item.id })
    }
  }

  // Subtle color per category
  const categoryColors = {
    Tops:        '#F5F0E8',
    Bottoms:     '#EEE6DC',
    Shoes:       '#E8DDD0',
    Bags:        '#F0E8E0',
    Accessories: '#EAE2D8',
  }

  const bgColor = categoryColors[item.category] || '#F5F0E8'

  return (
    <div
      className="card"
      style={{ overflow: 'hidden', position: 'relative' }}
    >
      {/* Favourite indicator strip */}
      {item.favourite && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, var(--accent-gold), var(--accent-warm))',
        }} />
      )}

      {/* Visual area */}
      <div style={{
        background: bgColor,
        height: '110px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        fontSize: '3rem',
      }}>
        {item.emoji}

        {/* Action buttons */}
        <div style={{
          position: 'absolute',
          top: '8px', right: '8px',
          display: 'flex',
          gap: '6px',
        }}>
          <button
            onClick={handleFavourite}
            title={item.favourite ? 'Remove from favourites' : 'Add to favourites'}
            style={{
              width: '28px', height: '28px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.7)',
              border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              transition: 'transform 0.15s ease',
            }}
          >
            <Heart
              size={12}
              fill={item.favourite ? '#C9A96E' : 'none'}
              color={item.favourite ? '#C9A96E' : 'var(--taupe)'}
            />
          </button>
          <button
            onClick={handleDelete}
            title="Remove item"
            style={{
              width: '28px', height: '28px',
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
      </div>

      {/* Info */}
      <div style={{ padding: '0.875rem' }}>
        <p style={{
          fontSize: '0.65rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--taupe)',
          marginBottom: '3px',
        }}>
          {item.category}
        </p>
        <h4 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.95rem',
          fontWeight: '400',
          color: 'var(--brown-deep)',
          marginBottom: '6px',
          textShadow: 'var(--shadow-text)',
        }}>
          {item.name}
        </h4>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="tag" style={{ fontSize: '0.6rem' }}>{item.aesthetic}</span>
          <span style={{ fontSize: '0.68rem', color: 'var(--taupe-light)' }}>{item.color}</span>
        </div>
      </div>
    </div>
  )
}
