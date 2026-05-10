// ============================================================
//  pages/Outfits.jsx — AI Outfit Recommendations
//  Demonstrates: useMemo, custom hook, context, props
// ============================================================

import React, { useState } from 'react'
import { Sparkles, Info } from 'lucide-react'
import { useStyle } from '../context/StyleContext'
import { useOutfitGenerator } from '../hooks/index'
import OutfitCard from '../components/OutfitCard'

const AESTHETIC_INFO = {
  'Clean Boy': {
    desc: 'Effortless masculine minimalism. Think neutral tones, quality basics, and intentional layering.',
    icons: ['👔', '🧥', '👖', '👟'],
  },
  'Clean Girl': {
    desc: 'Soft, put-together effortlessness. Dewy skin energy — glossy, natural, and quietly luxurious.',
    icons: ['👗', '🥿', '👜', '💄'],
  },
  'Minimal Lux': {
    desc: 'Quiet luxury. No logos, just quality. Investment pieces that whisper rather than shout.',
    icons: ['🧥', '⌚', '👞', '👜'],
  },
}

export default function Outfits() {
  const { activeAesthetic, setActiveAesthetic, weather } = useStyle()
  const { recommendations, topPick } = useOutfitGenerator()
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'list'

  const info = AESTHETIC_INFO[activeAesthetic] || AESTHETIC_INFO['Clean Boy']

  return (
    <main className="page-wrapper">
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>

        {/* ── Header ── */}
        <div style={{
          marginBottom: '2.5rem',
          paddingBottom: '2.5rem',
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
            AI Recommendations
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.5rem',
            fontWeight: '300',
            color: 'var(--brown-deep)',
            textShadow: 'var(--shadow-text)',
            marginBottom: '0.5rem',
          }}>
            Outfit Generator
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--taupe)' }}>
            Curated for {weather.temp}°C · {weather.city} · {weather.condition}
          </p>
        </div>

        {/* ── Aesthetic Tabs ── */}
        <div style={{
          display: 'flex',
          gap: '0',
          marginBottom: '2rem',
          border: '1px solid var(--beige-border)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          background: 'var(--cream-dark)',
        }}>
          {Object.keys(AESTHETIC_INFO).map(aesthetic => (
            <button
              key={aesthetic}
              onClick={() => setActiveAesthetic(aesthetic)}
              style={{
                flex: 1,
                padding: '12px 16px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.78rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                border: 'none',
                background: activeAesthetic === aesthetic ? 'var(--white)' : 'transparent',
                color: activeAesthetic === aesthetic ? 'var(--brown-deep)' : 'var(--taupe)',
                fontWeight: activeAesthetic === aesthetic ? '500' : '300',
                transition: 'all 0.2s ease',
                borderRight: '1px solid var(--beige-border)',
              }}
            >
              {aesthetic}
            </button>
          ))}
        </div>

        {/* ── Aesthetic Info Banner ── */}
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'flex-start',
          background: 'var(--white)',
          border: '1px solid var(--beige-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem',
          marginBottom: '2rem',
          animation: 'fadeIn 0.3s ease',
        }}>
          <div style={{ fontSize: '1.5rem', display: 'flex', gap: '4px' }}>
            {info.icons.map((icon, i) => <span key={i}>{icon}</span>)}
          </div>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: '400',
              color: 'var(--brown-deep)',
              marginBottom: '4px',
              fontSize: '1.1rem',
            }}>
              {activeAesthetic} Aesthetic
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--taupe)', fontStyle: 'italic' }}>
              {info.desc}
            </p>
          </div>
        </div>

        {/* ── Results count ── */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--taupe)' }}>
            <strong style={{ color: 'var(--brown-deep)' }}>{recommendations.length}</strong> outfits found
          </p>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['grid', 'list'].map(mode => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  border: '1px solid var(--beige-border)',
                  background: viewMode === mode ? 'var(--brown-deep)' : 'transparent',
                  color: viewMode === mode ? 'var(--cream)' : 'var(--taupe)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* ── Outfit Grid/List ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(280px, 1fr))' : '1fr',
          gap: '1.25rem',
        }}>
          {recommendations.map((outfit, i) => (
            <div key={outfit.id} style={{ animationDelay: `${i * 0.08}s` }}>
              <OutfitCard
                outfit={outfit}
                featured={i === 0}
                showScore={true}
              />
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}
