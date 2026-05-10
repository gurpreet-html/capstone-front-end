// ============================================================
//  AddItemModal.jsx — Modal to add new wardrobe items
//  Demonstrates: Controlled forms, useReducer dispatch, Props
// ============================================================

import React, { useState } from 'react'
import { X, Plus } from 'lucide-react'
import { useStyle } from '../context/StyleContext'

const CATEGORIES  = ['Tops', 'Bottoms', 'Shoes', 'Bags', 'Accessories', 'Outerwear']
const AESTHETICS  = ['Clean Boy', 'Clean Girl', 'Minimal Lux', 'Casual', 'Smart Casual']
const SEASONS     = ['All', 'Spring', 'Summer', 'Autumn', 'Winter']
const EMOJIS      = ['👔','👕','🧥','👗','🩱','👖','👟','👞','🥿','👜','🎒','⌚','🧣','🧤','👒']

export default function AddItemModal({ onClose }) {
  const { dispatch } = useStyle()

  const [form, setForm] = useState({
    name: '',
    category: 'Tops',
    color: '',
    aesthetic: 'Clean Boy',
    season: 'All',
    emoji: '👔',
  })

  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Please enter an item name.')
      return
    }
    if (!form.color.trim()) {
      setError('Please enter a color.')
      return
    }
    dispatch({
      type: 'ADD_ITEM',
      payload: { ...form, favourite: false },
    })
    onClose()
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    border: '1px solid var(--beige-border)',
    borderRadius: 'var(--radius-sm)',
    background: 'var(--cream)',
    color: 'var(--brown-deep)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.85rem',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '0.68rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--taupe)',
    marginBottom: '6px',
    fontWeight: '500',
  }

  return (
    // Backdrop
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(74, 55, 40, 0.25)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 200,
        padding: '1rem',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      {/* Modal panel */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--white)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--beige-border)',
          boxShadow: '0 24px 48px rgba(74,55,40,0.15)',
          width: '100%',
          maxWidth: '480px',
          maxHeight: '90vh',
          overflowY: 'auto',
          animation: 'fadeUp 0.3s ease',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid var(--beige-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem',
              fontWeight: '400',
              color: 'var(--brown-deep)',
              textShadow: 'var(--shadow-text)',
            }}>Add to Closet</h2>
            <p style={{ fontSize: '0.78rem', color: 'var(--taupe)', marginTop: '2px' }}>
              New piece for your digital wardrobe
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              width: '36px', height: '36px',
              borderRadius: '50%',
              background: 'var(--cream-dark)',
              border: '1px solid var(--beige-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} color="var(--taupe)" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Emoji picker */}
          <div>
            <label style={labelStyle}>Icon</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {EMOJIS.map(em => (
                <button
                  key={em}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, emoji: em }))}
                  style={{
                    width: '38px', height: '38px',
                    borderRadius: '8px',
                    border: form.emoji === em ? '2px solid var(--brown-deep)' : '1px solid var(--beige-border)',
                    background: form.emoji === em ? 'var(--beige-soft)' : 'transparent',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label style={labelStyle} htmlFor="name">Item Name *</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ribbed Polo, Cargo Trousers"
              style={inputStyle}
            />
          </div>

          {/* Two col: Category + Color */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={labelStyle} htmlFor="category">Category *</label>
              <select id="category" name="category" value={form.category} onChange={handleChange} style={inputStyle}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle} htmlFor="color">Color *</label>
              <input
                id="color"
                name="color"
                value={form.color}
                onChange={handleChange}
                placeholder="e.g. Navy, Cream"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Two col: Aesthetic + Season */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={labelStyle} htmlFor="aesthetic">Aesthetic</label>
              <select id="aesthetic" name="aesthetic" value={form.aesthetic} onChange={handleChange} style={inputStyle}>
                {AESTHETICS.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle} htmlFor="season">Season</label>
              <select id="season" name="season" value={form.season} onChange={handleChange} style={inputStyle}>
                {SEASONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p style={{ fontSize: '0.78rem', color: '#B55', background: '#FFF5F5', padding: '8px 12px', borderRadius: '6px', border: '1px solid #FFD0D0' }}>
              {error}
            </p>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn-outline"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              <Plus size={14} />
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
