// ============================================================
//  Navbar.jsx — Top Navigation
//  Uses: NavLink, Link from react-router-dom
// ============================================================

import React, { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Sparkles, BookMarked, Home, Shirt, User, Menu, X } from 'lucide-react'
import { useStyle } from '../context/StyleContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { user, savedOutfits } = useStyle()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { to: '/',        label: 'Home',     icon: Home    },
    { to: '/closet',  label: 'Closet',   icon: Shirt   },
    { to: '/outfits', label: 'Outfits',  icon: Sparkles },
    { to: '/saved',   label: 'Saved',    icon: BookMarked, badge: savedOutfits.length },
    { to: '/profile', label: 'Profile',  icon: User    },
  ]

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>

        {/* ── Logo ── */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMark}>S</span>
          <span className={styles.logoText}>ARTORIAL</span>
        </Link>

        {/* ── Desktop Nav ── */}
        <ul className={styles.desktopNav}>
          {navItems.map(({ to, label, icon: Icon, badge }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                <Icon size={15} strokeWidth={1.5} />
                {label}
                {badge > 0 && (
                  <span className={styles.badge}>{badge}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* ── User Chip ── */}
        <div className={styles.userChip}>
          <span className={styles.userAvatar}>
            {user.name.charAt(0)}
          </span>
          <span className={styles.userName}>{user.name}</span>
        </div>

        {/* ── Mobile Toggle ── */}
        <button
          className={styles.mobileToggle}
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {navItems.map(({ to, label, icon: Icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.activeMobile : ''}`
              }
              onClick={() => setMobileOpen(false)}
            >
              <Icon size={16} strokeWidth={1.5} />
              {label}
              {badge > 0 && <span className={styles.badge}>{badge}</span>}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}
