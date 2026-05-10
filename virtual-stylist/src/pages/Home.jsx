// ============================================================
//  pages/Home.jsx — Dashboard / Daily Curation
//  Demonstrates: useContext, custom hooks, conditional render
// ============================================================

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Shirt, Sun } from 'lucide-react'
import { useStyle } from '../context/StyleContext'
import { useOutfitGenerator } from '../hooks/index'
import WeatherCard from '../components/WeatherCard'
import OutfitCard from '../components/OutfitCard'
import styles from './Home.module.css'

// ── Aesthetic selector button (sub-component with Props) ───
function AestheticPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '8px 20px',
        borderRadius: '20px',
        border: '1px solid',
        borderColor: active ? 'var(--brown-deep)' : 'var(--beige-border)',
        background: active ? 'var(--brown-deep)' : 'transparent',
        color: active ? 'var(--cream)' : 'var(--taupe)',
        fontFamily: 'var(--font-body)',
        fontSize: '0.75rem',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        fontWeight: active ? '500' : '300',
      }}
    >
      {label}
    </button>
  )
}

export default function Home() {
  const { user, weather, activeAesthetic, setActiveAesthetic, wardrobe } = useStyle()
  const { topPick, otherPicks } = useOutfitGenerator()

  const AESTHETICS = ['Clean Boy', 'Clean Girl', 'Minimal Lux']

  // Quick stats from wardrobe
  const stats = {
    total: wardrobe.items.length,
    favourites: wardrobe.items.filter(i => i.favourite).length,
    categories: [...new Set(wardrobe.items.map(i => i.category))].length,
  }

  return (
    <main className="page-wrapper">
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>

        {/* ── Hero Greeting ── */}
        <section className={styles.hero}>
          <div>
            <p style={{
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--taupe)',
              marginBottom: '0.5rem',
            }}>
              Good morning,
            </p>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: '300',
              color: 'var(--brown-deep)',
              marginBottom: '0.5rem',
            }}>
              {user.name}. <em>What's the vibe today?</em>
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--taupe)', maxWidth: '480px' }}>
              Your daily curation is ready — curated for {weather.temp}°C {weather.city} weather.
            </p>
          </div>

          {/* Quick stats */}
          <div className={styles.statsRow}>
            {[
              { label: 'Wardrobe Pieces', value: stats.total, icon: '🧥' },
              { label: 'Saved Favourites', value: stats.favourites, icon: '❤️' },
              { label: 'Categories', value: stats.categories, icon: '📦' },
            ].map(stat => (
              <div key={stat.label} className={styles.statCard}>
                <span style={{ fontSize: '1.5rem' }}>{stat.icon}</span>
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  fontWeight: '300',
                  color: 'var(--brown-deep)',
                  lineHeight: '1',
                  textShadow: 'var(--shadow-text)',
                }}>
                  {stat.value}
                </span>
                <span style={{ fontSize: '0.68rem', color: 'var(--taupe)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Aesthetic Selector ── */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Your Aesthetic</h2>
              <p className={styles.sectionSub}>Filter outfits by your current mood</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {AESTHETICS.map(a => (
              <AestheticPill
                key={a}
                label={a}
                active={activeAesthetic === a}
                onClick={() => setActiveAesthetic(a)}
              />
            ))}
          </div>
        </section>

        {/* ── Main Grid: Weather + Top Pick ── */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Daily Curation</h2>
              <p className={styles.sectionSub}>AI-matched to your weather and aesthetic</p>
            </div>
            <Link to="/outfits" className="btn-outline" style={{ textDecoration: 'none' }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.mainGrid}>
            {/* Weather card */}
            <div>
              <WeatherCard weather={weather} />
            </div>

            {/* Featured outfit */}
            <div style={{ animationDelay: '0.1s' }}>
              {topPick ? (
                <OutfitCard outfit={topPick} featured={true} showScore={true} />
              ) : (
                <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                  <p>No outfits matched. Try changing your aesthetic.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── More Picks ── */}
        {otherPicks.length > 0 && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <div>
                <h2 className={styles.sectionTitle}>More Looks</h2>
                <p className={styles.sectionSub}>Other curated combinations for today</p>
              </div>
            </div>
            <div className={styles.picksGrid}>
              {otherPicks.slice(0, 3).map((outfit, i) => (
                <div key={outfit.id} style={{ animationDelay: `${i * 0.1}s` }}>
                  <OutfitCard outfit={outfit} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── CTA Banner ── */}
        <section style={{
          background: 'linear-gradient(135deg, var(--brown-deep) 0%, var(--brown-mid) 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
          flexWrap: 'wrap',
        }}>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem',
              fontWeight: '300',
              color: 'var(--cream)',
              marginBottom: '0.5rem',
              textShadow: '0 1px 4px rgba(0,0,0,0.2)',
            }}>
              Build your Digital Closet
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--taupe-light)' }}>
              Add your wardrobe pieces and get smarter recommendations.
            </p>
          </div>
          <Link to="/closet" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 28px',
            background: 'var(--cream)',
            color: 'var(--brown-deep)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8rem',
            fontWeight: '500',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            transition: 'opacity 0.2s ease',
          }}>
            <Shirt size={14} />
            Open Closet
          </Link>
        </section>

      </div>
    </main>
  )
}
