// ============================================================
//  StyleContext.jsx  —  Global State via React Context API
//  Manages: wardrobe, saved outfits, user profile, theme
// ============================================================

import React, { createContext, useContext, useState, useEffect, useReducer } from 'react'

// ── 1. Create the Context ──────────────────────────────────
const StyleContext = createContext(null)

// ── 2. Wardrobe Reducer (useReducer demo) ─────────────────
function wardrobeReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [...state.items, { ...action.payload, id: Date.now() }],
      }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      }
    case 'TOGGLE_FAVOURITE':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload
            ? { ...item, favourite: !item.favourite }
            : item
        ),
      }
    default:
      return state
  }
}

// ── 3. Seed Data ───────────────────────────────────────────
const INITIAL_WARDROBE = {
  items: [
    { id: 1, name: 'Linen Overshirt',         category: 'Tops',     color: 'Beige',    season: 'Spring', aesthetic: 'Clean Boy',  favourite: false, emoji: '👔' },
    { id: 2, name: 'Tailored Trousers',        category: 'Bottoms',  color: 'Camel',    season: 'All',    aesthetic: 'Minimal Lux',favourite: true,  emoji: '👖' },
    { id: 3, name: 'White Tee',                category: 'Tops',     color: 'White',    season: 'All',    aesthetic: 'Clean Boy',  favourite: false, emoji: '👕' },
    { id: 4, name: 'Cashmere Crewneck',        category: 'Tops',     color: 'Ivory',    season: 'Winter', aesthetic: 'Minimal Lux',favourite: true,  emoji: '🧥' },
    { id: 5, name: 'Pleated Midi Skirt',       category: 'Bottoms',  color: 'Taupe',    season: 'Spring', aesthetic: 'Clean Girl', favourite: false, emoji: '👗' },
    { id: 6, name: 'Leather Loafers',          category: 'Shoes',    color: 'Tan',      season: 'All',    aesthetic: 'Minimal Lux',favourite: true,  emoji: '👞' },
    { id: 7, name: 'Slip-on Mules',            category: 'Shoes',    color: 'Cream',    season: 'Spring', aesthetic: 'Clean Girl', favourite: false, emoji: '🥿' },
    { id: 8, name: 'Structured Tote',          category: 'Bags',     color: 'Brown',    season: 'All',    aesthetic: 'Minimal Lux',favourite: false, emoji: '👜' },
    { id: 9, name: 'Knit Vest',                category: 'Tops',     color: 'Oat',      season: 'Autumn', aesthetic: 'Clean Boy',  favourite: false, emoji: '🧣' },
    { id: 10, name: 'Wide-Leg Denim',          category: 'Bottoms',  color: 'Light',    season: 'All',    aesthetic: 'Clean Boy',  favourite: true,  emoji: '🩲' },
    { id: 11, name: 'Silk Camisole',           category: 'Tops',     color: 'Champagne',season: 'Summer', aesthetic: 'Clean Girl', favourite: false, emoji: '👙' },
    { id: 12, name: 'Minimalist Watch',        category: 'Accessories',color:'Gold',    season: 'All',    aesthetic: 'Minimal Lux',favourite: true,  emoji: '⌚' },
  ]
}

const MOCK_WEATHER = {
  city: 'New Delhi',
  temp: 28,
  condition: 'Sunny',
  humidity: 42,
  icon: '☀️',
}

// ── 4. Provider Component ─────────────────────────────────
export function StyleProvider({ children }) {
  // useReducer for wardrobe management
  const [wardrobe, dispatch] = useReducer(wardrobeReducer, INITIAL_WARDROBE)

  // useState for other global state
  const [savedOutfits, setSavedOutfits] = useState([])
  const [activeAesthetic, setActiveAesthetic] = useState('Clean Boy')
  const [weather] = useState(MOCK_WEATHER)
  const [user] = useState({
    name: 'Aryan',
    style: 'Minimal Luxury',
    joined: '2024',
  })

  // Save outfit to collection
  function saveOutfit(outfit) {
    setSavedOutfits(prev => {
      const exists = prev.find(o => o.id === outfit.id)
      if (exists) return prev.filter(o => o.id !== outfit.id) // toggle off
      return [...prev, { ...outfit, savedAt: new Date().toLocaleDateString() }]
    })
  }

  function isOutfitSaved(id) {
    return savedOutfits.some(o => o.id === id)
  }

  // Expose everything through context value
  const value = {
    wardrobe,
    dispatch,
    savedOutfits,
    saveOutfit,
    isOutfitSaved,
    activeAesthetic,
    setActiveAesthetic,
    weather,
    user,
  }

  return (
    <StyleContext.Provider value={value}>
      {children}
    </StyleContext.Provider>
  )
}

// ── 5. Custom Hook (clean consumer API) ───────────────────
export function useStyle() {
  const context = useContext(StyleContext)
  if (!context) {
    throw new Error('useStyle must be used inside <StyleProvider>')
  }
  return context
}
