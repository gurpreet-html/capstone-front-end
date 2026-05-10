// ============================================================
//  pages/Profile.jsx — User Style Profile
//  Demonstrates: useContext, derived state, props passing
// ============================================================

import React from 'react'
import { Link } from 'react-router-dom'
import { Shirt, Bookmark, Heart, Palette, Star, ArrowRight } from 'lucide-react'
import { useStyle } from '../context/StyleContext'

// Sub-component: StatTile (Props demo)
function StatTile({ icon: Icon, label, value, color = 'var(--brown-deep)' }) {
  return (
    <div className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
      <div style={{
        width: '42px', height: '42px',
        borderRadius: '50%',
        background: 'var(--cream-dark)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 0.75rem',
      }}>
        <Icon size={18} color={color} strokeWidth={1.5} />
      </div>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '2rem',
        fontWeight: '300',
        color: 'var(--brown-deep)',
        textShadow: 'var(--shadow-text)',
        lineHeight: '1',
        marginBottom: '4px',
      }}>
        {value}
      </p>
      <p style={{ fontSize: '0.7rem', color: 'var(--taupe)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        {label}
      </p>
    </div>
  )
}

// Sub-component: StyleDNABar (Props demo)
function StyleDNABar({ label, percentage, color }) {
  return (
    <div style={{ marginBottom: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--brown-deep)' }}>{label}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--taupe)' }}>{percentage}%</span>
      </div>
      <div style={{
        height: '4px',
        background: 'var(--beige-soft)',
        borderRadius: '2px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${percentage}%`,
          background: color,
          borderRadius: '2px',
          transition: 'width 0.8s var(--ease-luxury)',
        }} />
      </div>
    </div>
  )
}

export default function Profile() {
  const { user, wardrobe, savedOutfits } = useStyle()

  // Derived stats
  const total     = wardrobe.items.length
  const favCount  = wardrobe.items.filter(i => i.favourite).length
  const catCount  = [...new Set(wardrobe.items.map(i => i.category))].length

  // Style DNA breakdown
  const aestheticBreakdown = wardrobe.items.reduce((acc, item) => {
    acc[item.aesthetic] = (acc[item.aesthetic] || 0) + 1
    return acc
  }, {})

  const totalItems = wardrobe.items.length || 1
  const dnaData = Object.entries(aestheticBreakdown).map(([label, count]) => ({
    label,
    percentage: Math.round((count / totalItems) * 100),
  }))

  const dnaColors = {
    'Clean Boy':  '#8C7867',
    'Clean Girl': '#C9A96E',
    'Minimal Lux':'#4A3728',
    'Casual':     '#B5A898',
    'Smart Casual':'#6B4F3A',
  }

  return (
    <main className="page-wrapper">
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>

        {/* ── Profile Header ── */}
        <div style={{
          display: 'flex',
          gap: '2rem',
          alignItems: 'center',
          marginBottom: '2.5rem',
          paddingBottom: '2.5rem',
          borderBottom: '1px solid var(--beige-border)',
          animation: 'fadeUp 0.5s ease',
          flexWrap: 'wrap',
        }}>
          {/* Avatar */}
          <div style={{
            width: '96px', height: '96px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--brown-mid), var(--brown-deep))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 8px 24px rgba(74,55,40,0.2)',
          }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.5rem',
              color: 'var(--cream)',
              fontStyle: 'italic',
              fontWeight: '300',
            }}>
              {user.name.charAt(0)}
            </span>
          </div>

          {/* Info */}
          <div>
            <p style={{ fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--taupe)', marginBottom: '4px' }}>
              Style Profile
            </p>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.5rem',
              fontWeight: '300',
              color: 'var(--brown-deep)',
              textShadow: 'var(--shadow-text)',
              marginBottom: '4px',
            }}>
              {user.name}
            </h1>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="badge">
                <Star size={10} />
                {user.style}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--taupe)' }}>
                Member since {user.joined}
              </span>
            </div>
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '1rem',
          marginBottom: '2.5rem',
          animation: 'fadeUp 0.6s ease 0.1s both',
        }}>
          <StatTile icon={Shirt}    label="Wardrobe Items" value={total} />
          <StatTile icon={Heart}    label="Favourites"     value={favCount} color="var(--accent-gold)" />
          <StatTile icon={Bookmark} label="Saved Outfits"  value={savedOutfits.length} />
          <StatTile icon={Palette}  label="Categories"     value={catCount} color="var(--taupe)" />
        </div>

        {/* ── Two Column ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.5rem',
          animation: 'fadeUp 0.6s ease 0.2s both',
        }}>

          {/* Style DNA */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.3rem',
              fontWeight: '400',
              color: 'var(--brown-deep)',
              marginBottom: '0.4rem',
              textShadow: 'var(--shadow-text)',
            }}>
              Style DNA
            </h2>
            <p style={{ fontSize: '0.78rem', color: 'var(--taupe)', marginBottom: '1.5rem' }}>
              Based on your wardrobe composition
            </p>
            {dnaData.sort((a, b) => b.percentage - a.percentage).map(({ label, percentage }) => (
              <StyleDNABar
                key={label}
                label={label}
                percentage={percentage}
                color={dnaColors[label] || 'var(--taupe)'}
              />
            ))}
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card" style={{ padding: '1.5rem' }}>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                fontWeight: '400',
                color: 'var(--brown-deep)',
                marginBottom: '1rem',
                textShadow: 'var(--shadow-text)',
              }}>
                Quick Actions
              </h2>
              {[
                { to: '/closet',  label: 'Manage Wardrobe',     sub: `${total} pieces`,          icon: Shirt },
                { to: '/outfits', label: 'Get Recommendations',  sub: 'AI-curated for today',     icon: Palette },
                { to: '/saved',   label: 'View Saved Outfits',   sub: `${savedOutfits.length} saved`, icon: Bookmark },
              ].map(({ to, label, sub, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    transition: 'background 0.2s ease',
                    marginBottom: '4px',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--cream-dark)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: '36px', height: '36px',
                    borderRadius: '8px',
                    background: 'var(--beige-soft)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={16} color="var(--brown-deep)" strokeWidth={1.5} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.85rem', color: 'var(--brown-deep)', fontWeight: '400' }}>{label}</p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--taupe)' }}>{sub}</p>
                  </div>
                  <ArrowRight size={14} color="var(--taupe-light)" />
                </Link>
              ))}
            </div>

            {/* About section */}
            <div className="card" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, #F0E8DC, #E4D9CC)' }}>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--taupe)', marginBottom: '8px' }}>
                Project Info
              </p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: '400', color: 'var(--brown-deep)', marginBottom: '8px', textShadow: 'var(--shadow-text)' }}>
                SARTORIAL AI
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--taupe)', lineHeight: '1.6' }}>
                BTech Capstone Project · React.js · Context API · Custom Hooks · React Router DOM
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
