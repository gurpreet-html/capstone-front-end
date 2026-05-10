// ============================================================
//  hooks/index.js  —  Custom React Hooks
//  Demonstrates: useEffect, useState, useMemo, useCallback
// ============================================================

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useStyle } from '../context/StyleContext'

// ── useOutfitGenerator ────────────────────────────────────
// Core AI-style outfit recommendation engine
export function useOutfitGenerator() {
  const { wardrobe, activeAesthetic, weather } = useStyle()

  // All outfit "recipes" for the AI to pick from
  const OUTFIT_RECIPES = [
    {
      id: 'cb-spring-01',
      name: 'The Clean Boy — Spring Edit',
      aesthetic: 'Clean Boy',
      season: 'Spring',
      minTemp: 20,
      maxTemp: 32,
      description: 'Effortless layering with neutral tones and clean silhouettes.',
      occasion: 'Casual / Campus',
      pieces: ['White Tee', 'Linen Overshirt', 'Wide-Leg Denim', 'Leather Loafers'],
      tags: ['Neutral', 'Layered', 'Effortless'],
      colorStory: 'White · Beige · Light Denim',
      imageGradient: 'linear-gradient(135deg, #F5F0E8 0%, #E8DDD0 50%, #D4C8B8 100%)',
    },
    {
      id: 'ml-all-01',
      name: 'The Minimal Luxury — Day Edit',
      aesthetic: 'Minimal Lux',
      season: 'All',
      minTemp: 18,
      maxTemp: 35,
      description: 'Understated elegance. Let fabric quality speak louder than logos.',
      occasion: 'Work / Meetings',
      pieces: ['Cashmere Crewneck', 'Tailored Trousers', 'Leather Loafers', 'Minimalist Watch'],
      tags: ['Polished', 'Elevated', 'Quiet Luxury'],
      colorStory: 'Ivory · Camel · Tan · Gold',
      imageGradient: 'linear-gradient(135deg, #EDE5D8 0%, #D8C9B8 50%, #C9B8A8 100%)',
    },
    {
      id: 'cg-spring-01',
      name: 'The Clean Girl — Spring Glow',
      aesthetic: 'Clean Girl',
      season: 'Spring',
      minTemp: 22,
      maxTemp: 36,
      description: 'Dewy skin energy meets soft, breathable fabrics.',
      occasion: 'Brunch / Leisure',
      pieces: ['Silk Camisole', 'Pleated Midi Skirt', 'Slip-on Mules', 'Structured Tote'],
      tags: ['Soft', 'Feminine', 'Glowy'],
      colorStory: 'Champagne · Taupe · Cream · Brown',
      imageGradient: 'linear-gradient(135deg, #F8EFE5 0%, #ECD9C6 50%, #DFCDB8 100%)',
    },
    {
      id: 'cb-autumn-01',
      name: 'The Clean Boy — Autumn Layers',
      aesthetic: 'Clean Boy',
      season: 'Autumn',
      minTemp: 14,
      maxTemp: 24,
      description: 'Earthy tones and cozy textures for the cooler months.',
      occasion: 'Weekend / Outings',
      pieces: ['Knit Vest', 'White Tee', 'Wide-Leg Denim', 'Leather Loafers'],
      tags: ['Warm Tones', 'Textured', 'Layered'],
      colorStory: 'Oat · White · Light Denim · Tan',
      imageGradient: 'linear-gradient(135deg, #EDE0CF 0%, #D9C8B4 50%, #C9B89E 100%)',
    },
    {
      id: 'ml-winter-01',
      name: 'The Minimal Luxury — Winter Edition',
      aesthetic: 'Minimal Lux',
      season: 'Winter',
      minTemp: 8,
      maxTemp: 20,
      description: 'Monochromatic warmth. Cashmere is your best investment.',
      occasion: 'Work / Events',
      pieces: ['Cashmere Crewneck', 'Tailored Trousers', 'Leather Loafers', 'Structured Tote', 'Minimalist Watch'],
      tags: ['Monochrome', 'Warm', 'Refined'],
      colorStory: 'Ivory · Camel · Brown',
      imageGradient: 'linear-gradient(135deg, #E8DDD0 0%, #D0C0B0 50%, #C0AFA0 100%)',
    },
  ]

  // Smart recommendation engine using useMemo
  const recommendations = useMemo(() => {
    return OUTFIT_RECIPES
      .map(recipe => {
        let score = 0

        // Score by aesthetic match
        if (recipe.aesthetic === activeAesthetic) score += 40
        else if (recipe.aesthetic.includes(activeAesthetic.split(' ')[0])) score += 20

        // Score by weather temperature match
        if (weather.temp >= recipe.minTemp && weather.temp <= recipe.maxTemp) score += 30

        // Score by how many wardrobe items match
        const ownedPieces = recipe.pieces.filter(piece =>
          wardrobe.items.some(item => item.name === piece)
        )
        score += ownedPieces.length * 8

        return { ...recipe, score, ownedCount: ownedPieces.length }
      })
      .sort((a, b) => b.score - a.score)
  }, [activeAesthetic, weather.temp, wardrobe.items])

  const topPick = recommendations[0]
  const otherPicks = recommendations.slice(1)

  return { recommendations, topPick, otherPicks }
}

// ── useWardrobeFilter ─────────────────────────────────────
// Handles filtering and searching wardrobe items
export function useWardrobeFilter() {
  const { wardrobe } = useStyle()
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [aestheticFilter, setAestheticFilter] = useState('All')
  const [showFavourites, setShowFavourites] = useState(false)

  const categories = useMemo(() => {
    const cats = [...new Set(wardrobe.items.map(i => i.category))]
    return ['All', ...cats]
  }, [wardrobe.items])

  const aesthetics = useMemo(() => {
    const aes = [...new Set(wardrobe.items.map(i => i.aesthetic))]
    return ['All', ...aes]
  }, [wardrobe.items])

  const filtered = useMemo(() => {
    return wardrobe.items.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                          item.color.toLowerCase().includes(search.toLowerCase())
      const matchCat    = categoryFilter === 'All' || item.category === categoryFilter
      const matchAes    = aestheticFilter === 'All' || item.aesthetic === aestheticFilter
      const matchFav    = !showFavourites || item.favourite
      return matchSearch && matchCat && matchAes && matchFav
    })
  }, [wardrobe.items, search, categoryFilter, aestheticFilter, showFavourites])

  const clearFilters = useCallback(() => {
    setSearch('')
    setCategoryFilter('All')
    setAestheticFilter('All')
    setShowFavourites(false)
  }, [])

  return {
    filtered,
    search, setSearch,
    categoryFilter, setCategoryFilter,
    aestheticFilter, setAestheticFilter,
    showFavourites, setShowFavourites,
    categories,
    aesthetics,
    clearFilters,
    total: wardrobe.items.length,
  }
}

// ── useLocalStorage ───────────────────────────────────────
// Generic hook for persisting state in localStorage
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (err) {
      console.error('useLocalStorage error:', err)
    }
  }, [key, storedValue])

  return [storedValue, setValue]
}
