// ============================================================
//  pages/Closet.jsx — Digital Wardrobe Manager
//  Demonstrates: useReducer (via context), useWardrobeFilter
// ============================================================

import React, { useState } from 'react'
import { Plus, Search, SlidersHorizontal, Heart, X } from 'lucide-react'
import { useWardrobeFilter } from '../hooks/index'
import WardrobeItem from '../components/WardrobeItem'
import AddItemModal from '../components/AddItemModal'
import styles from './Closet.module.css'

export default function Closet() {
  const {
    filtered, search, setSearch,
    categoryFilter, setCategoryFilter,
    aestheticFilter, setAestheticFilter,
    showFavourites, setShowFavourites,
    categories, aesthetics,
    clearFilters, total,
  } = useWardrobeFilter()

  const [showModal, setShowModal] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const hasActiveFilters = search || categoryFilter !== 'All' || aestheticFilter !== 'All' || showFavourites

  return (
    <main className="page-wrapper">
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>

        {/* ── Page Header ── */}
        <div className={styles.pageHeader}>
          <div>
            <p style={{
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--taupe)',
              marginBottom: '6px',
            }}>
              Digital Wardrobe
            </p>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.5rem',
              fontWeight: '300',
              color: 'var(--brown-deep)',
              textShadow: 'var(--shadow-text)',
            }}>
              Your Closet
            </h1>
            <p style={{ fontSize: '0.85rem', color: 'var(--taupe)', marginTop: '6px' }}>
              {total} pieces · {filtered.length} showing
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="btn-primary"
          >
            <Plus size={14} />
            Add Item
          </button>
        </div>

        {/* ── Search + Filter Bar ── */}
        <div className={styles.filterBar}>
          {/* Search Input */}
          <div className={styles.searchWrapper}>
            <Search size={15} color="var(--taupe)" style={{ flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search by name or colour..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--taupe)', display: 'flex' }}>
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(f => !f)}
            className={`btn-outline ${showFilters ? styles.filterActive : ''}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            <SlidersHorizontal size={14} />
            Filters
            {hasActiveFilters && <span className={styles.filterDot} />}
          </button>

          {/* Favourites toggle */}
          <button
            onClick={() => setShowFavourites(f => !f)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 18px',
              border: '1px solid',
              borderColor: showFavourites ? 'var(--accent-gold)' : 'var(--beige-border)',
              background: showFavourites ? '#FFF8F0' : 'transparent',
              color: showFavourites ? 'var(--accent-gold)' : 'var(--taupe)',
              borderRadius: 'var(--radius-sm)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.78rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
            }}
          >
            <Heart size={13} fill={showFavourites ? 'currentColor' : 'none'} />
            Favourites
          </button>
        </div>

        {/* ── Expandable Filters ── */}
        {showFilters && (
          <div className={styles.filterPanel}>
            <div className={styles.filterGroup}>
              <p className={styles.filterLabel}>Category</p>
              <div className={styles.filterChips}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`${styles.filterChip} ${categoryFilter === cat ? styles.chipActive : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.filterGroup}>
              <p className={styles.filterLabel}>Aesthetic</p>
              <div className={styles.filterChips}>
                {aesthetics.map(a => (
                  <button
                    key={a}
                    onClick={() => setAestheticFilter(a)}
                    className={`${styles.filterChip} ${aestheticFilter === a ? styles.chipActive : ''}`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--taupe)',
                  textDecoration: 'underline',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  letterSpacing: '0.04em',
                }}
              >
                Clear all filters
              </button>
            )}
          </div>
        )}

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <div className={styles.wardrobeGrid}>
            {filtered.map(item => (
              <WardrobeItem key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <span style={{ fontSize: '3rem' }}>🪣</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: '400', color: 'var(--brown-deep)' }}>
              Nothing here
            </h3>
            <p style={{ color: 'var(--taupe)', fontSize: '0.85rem' }}>
              {hasActiveFilters
                ? 'Try adjusting your filters.'
                : 'Add your first item to get started.'}
            </p>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="btn-outline" style={{ marginTop: '1rem' }}>
                Clear Filters
              </button>
            )}
          </div>
        )}

      </div>

      {/* ── Add Item Modal ── */}
      {showModal && <AddItemModal onClose={() => setShowModal(false)} />}
    </main>
  )
}
