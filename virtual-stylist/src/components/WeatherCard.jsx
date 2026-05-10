// ============================================================
//  WeatherCard.jsx — Daily Weather & Curation Card
//  Demonstrates: Props, conditional rendering
// ============================================================

import React from 'react'
import { Wind, Droplets, Thermometer } from 'lucide-react'

// ── Sub-component: WeatherStat (demonstrates Props) ────────
function WeatherStat({ icon: Icon, label, value }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
    }}>
      <Icon size={14} color="var(--taupe)" strokeWidth={1.5} />
      <span style={{ fontSize: '0.7rem', color: 'var(--taupe)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        {label}
      </span>
      <span style={{ fontSize: '0.85rem', color: 'var(--brown-deep)', fontWeight: '500' }}>
        {value}
      </span>
    </div>
  )
}

// ── Main Component ─────────────────────────────────────────
export default function WeatherCard({ weather, recommendation }) {
  // Determine outfit context from temperature
  const getTemperatureContext = (temp) => {
    if (temp >= 30) return { label: 'Hot & Sunny', advice: 'Go breathable — linen and cotton only.' }
    if (temp >= 24) return { label: 'Warm',        advice: 'Light layers. A linen overshirt is perfect.' }
    if (temp >= 18) return { label: 'Pleasant',    advice: 'Great for your favourite tailored look.' }
    if (temp >= 12) return { label: 'Cool',        advice: 'Layer up. Knits are your best friend today.' }
    return { label: 'Cold', advice: 'Full layering day. Cashmere + coat.' }
  }

  const context = getTemperatureContext(weather.temp)

  return (
    <div style={{
      background: 'linear-gradient(135deg, #EDE5D8 0%, #D9CEC0 100%)',
      borderRadius: 'var(--radius-lg)',
      padding: '2rem',
      border: '1px solid var(--beige-border)',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-20px', right: '-20px',
        width: '120px', height: '120px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.15)',
        pointerEvents: 'none',
      }} />

      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--taupe)',
            marginBottom: '4px',
          }}>
            📍 {weather.city}
          </p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '3.5rem',
            fontWeight: '300',
            color: 'var(--brown-deep)',
            lineHeight: '1',
            letterSpacing: '-0.02em',
            textShadow: 'var(--shadow-text)',
          }}>
            {weather.temp}°
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--taupe)', marginTop: '4px' }}>
            {context.label}
          </p>
        </div>
        <div style={{ fontSize: '3.5rem', lineHeight: '1' }}>
          {weather.icon}
        </div>
      </div>

      {/* Stats row — demonstrates passing props to WeatherStat */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1rem',
        background: 'rgba(255,255,255,0.3)',
        borderRadius: 'var(--radius-md)',
        padding: '1rem',
      }}>
        <WeatherStat icon={Thermometer} label="Feels"    value={`${weather.temp - 2}°`} />
        <WeatherStat icon={Droplets}    label="Humidity" value={`${weather.humidity}%`} />
        <WeatherStat icon={Wind}        label="Wind"     value="8 km/h" />
      </div>

      {/* Styling advice */}
      <div style={{
        padding: '1rem',
        background: 'rgba(255,255,255,0.4)',
        borderRadius: 'var(--radius-sm)',
        borderLeft: '2px solid var(--taupe-light)',
      }}>
        <p style={{ fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--taupe)', marginBottom: '4px' }}>
          Stylist's Note
        </p>
        <p style={{ fontSize: '0.85rem', color: 'var(--brown-deep)', fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>
          "{context.advice}"
        </p>
      </div>

    </div>
  )
}
