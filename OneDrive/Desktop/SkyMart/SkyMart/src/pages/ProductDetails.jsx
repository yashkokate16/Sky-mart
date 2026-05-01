import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [wishlisted, setWishlisted] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  // ✅ FIXED: dependency array is now inside useEffect, not floating below it
  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => { setProduct(res.data); setLoading(false) })
      .catch((err) => { setError('Failed to load product.'); setLoading(false) })
  }, [id]) // ✅ FIXED: [id] is now correctly inside useEffect

  const handleQtyChange = (delta) =>
    setQty((q) => Math.min(Math.max(q + delta, 1), 99))

  const handleAddToCart = () => { if (!added) setAdded(true) }

  const ratingValue =
    typeof product?.rating === 'object'
      ? product?.rating?.rate ?? 0
      : product?.rating ?? 0

  const reviewCount =
    typeof product?.rating === 'object'
      ? product?.rating?.count ?? 0
      : 0

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(ratingValue))

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) return (
    <div style={s.page}>
      <div style={s.loaderWrap}>
        <div style={s.spinner} />
        <p style={s.loaderText}>Loading product…</p>
      </div>
    </div>
  )

  // ── Error ─────────────────────────────────────────────────────────────────
  if (error) return (
    <div style={s.page}>
      <div style={s.errorWrap}>
        <span style={s.errorIcon}>✕</span>
        <p style={s.errorText}>{error}</p>
      </div>
    </div>
  )

  if (!product) return null

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div style={s.page}>
      <style>{css}</style>

      {/* Breadcrumb */}
      <nav style={s.breadcrumb}>
        <span style={s.breadLink}>Home</span>
        <span style={s.breadSep}>/</span>
        <span style={s.breadLink}>{product.category}</span>
        <span style={s.breadSep}>/</span>
        <span style={s.breadCurrent}>{product.title?.slice(0, 32)}…</span>
      </nav>

      {/* Main Card */}
      <div style={s.card}>

        {/* LEFT — Image */}
        <div style={s.imageCol}>
          <div style={s.imgWrap}>
            <button
              style={{ ...s.wishBtn, ...(wishlisted ? s.wishActive : {}) }}
              onClick={() => setWishlisted((w) => !w)}
              className="wish-btn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlisted ? '#E24B4A' : 'none'}>
                <path
                  d="M12 21C12 21 3 14.5 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 13 5.08C14.09 3.81 15.76 3 17.5 3C20.58 3 23 5.42 23 8.5C23 14.5 14 21 12 21Z"
                  stroke={wishlisted ? '#E24B4A' : '#aaa'}
                  strokeWidth="1.5"
                />
              </svg>
            </button>

            <img
              src={product.image}
              alt={product.title}
              style={s.productImg}
              className="product-img"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/300' }}
            />
          </div>

          {/* Category pill */}
          <div style={s.categoryWrap}>
            <span style={s.categoryPill}>{product.category}</span>
            <span style={s.productId}>SKU: #{String(product.id).padStart(4, '0')}</span>
          </div>
        </div>

        {/* RIGHT — Details */}
        <div style={s.detailCol}>

          {/* Title */}
          <h1 style={s.title}>{product.title}</h1>

          {/* Rating Row */}
          <div style={s.ratingRow}>
            <div style={s.stars}>
              {stars.map((filled, i) => (
                <span key={i} style={{ color: filled ? '#EF9F27' : '#ddd', fontSize: 13 }}>★</span>
              ))}
            </div>
            <span style={s.ratingNum}>{ratingValue}</span>
            {reviewCount > 0 && (
              <span style={s.reviewCount}>
                ({reviewCount.toLocaleString()} reviews)
              </span>
            )}
          </div>

          {/* Price */}
          <div style={s.priceRow}>
            <span style={s.price}>${product.price}</span>
            {discount && (
              <>
                <span style={s.priceOld}>${product.originalPrice}</span>
                <span style={s.discountPill}>{discount}% off</span>
              </>
            )}
          </div>

          <div style={s.divider} />

          {/* Tabs */}
          <div style={s.tabs}>
            {['description', 'details'].map((tab) => (
              <button
                key={tab}
                style={{ ...s.tab, ...(activeTab === tab ? s.tabActive : {}) }}
                onClick={() => setActiveTab(tab)}
                className="tab-btn"
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div style={s.tabContent}>
            {activeTab === 'description' && (
              <p style={s.description}>{product.description}</p>
            )}
            {activeTab === 'details' && (
              <table style={s.table}>
                <tbody>
                  {[
                    ['Product ID', product.id],
                    ['Category', product.category],
                    ['Rating', `${ratingValue} / 5`],
                    ['Total Reviews', reviewCount || '—'],
                    ['Price', `$${product.price}`],
                  ].map(([label, value]) => (
                    <tr key={label} style={s.tableRow}>
                      <td style={s.tdLabel}>{label}</td>
                      <td style={s.tdValue}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div style={s.divider} />

          {/* Qty + Actions */}
          <div style={s.purchaseRow}>
            <div style={s.qtyBox}>
              <button style={s.qtyBtn} onClick={() => handleQtyChange(-1)}>−</button>
              <span style={s.qtyVal}>{qty}</span>
              <button style={s.qtyBtn} onClick={() => handleQtyChange(1)}>+</button>
            </div>

            <button
              style={{ ...s.btnAdd, ...(added ? s.btnAdded : {}) }}
              onClick={handleAddToCart}
              className="btn-add"
            >
              {added ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {qty > 1 ? `${qty} Added!` : 'Added!'}
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Add to Cart
                </>
              )}
            </button>

            <button style={s.btnOutline} className="btn-outline">Buy Now</button>
          </div>

          {/* Trust Badges */}
          <div style={s.badges}>
            {[
              { icon: '🚚', label: 'Free Shipping' },
              { icon: '↩️', label: '30-Day Returns' },
              { icon: '🔒', label: 'Secure Payment' },
            ].map(({ icon, label }) => (
              <div key={label} style={s.badge}>
                <span style={s.badgeIcon}>{icon}</span>
                <span style={s.badgeLabel}>{label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

// ── Styles ──────────────────────────────────────────────────────────────────
const s = {
  page: {
    minHeight: '100vh',
    background: '#F7F7F5',
    padding: '24px 20px 60px',
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    boxSizing: 'border-box',
  },
  loaderWrap: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', minHeight: '60vh', gap: 16,
  },
  spinner: {
    width: 40, height: 40, borderRadius: '50%',
    border: '3px solid #e0e0e0', borderTopColor: '#1a1a2e',
    animation: 'spin 0.8s linear infinite',
  },
  loaderText: { color: '#888', fontSize: 14 },
  errorWrap: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', minHeight: '60vh', gap: 12,
  },
  errorIcon: {
    width: 48, height: 48, borderRadius: '50%',
    background: '#FCEBEB', color: '#A32D2D',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 22, fontWeight: 700,
  },
  errorText: { color: '#A32D2D', fontSize: 15 },

  breadcrumb: {
    display: 'flex', alignItems: 'center', gap: 6,
    marginBottom: 24, maxWidth: 720, margin: '0 auto 16px',
  },
  breadLink: {
    fontSize: 13, color: '#888', cursor: 'pointer', textTransform: 'capitalize',
  },
  breadSep: { fontSize: 13, color: '#ccc' },
  breadCurrent: { fontSize: 13, color: '#1a1a2e', fontWeight: 500 },

  card: {
    maxWidth: 720, margin: '0 auto',
    background: '#fff', borderRadius: 20,
    boxShadow: '0 4px 32px rgba(0,0,0,0.07)',
    border: '0.5px solid rgba(0,0,0,0.08)',
    display: 'flex', flexWrap: 'wrap',
    overflow: 'hidden',
  },

  // LEFT col
  imageCol: {
    flex: '0 0 260px', maxWidth: '100%',
    background: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    padding: '24px 20px 18px', gap: 12, position: 'relative',
  },
  imgWrap: {
    position: 'relative', width: 160, height: 160,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  wishBtn: {
    position: 'absolute', top: 0, right: 0, zIndex: 2,
    width: 30, height: 30, borderRadius: '50%',
    background: 'rgba(255,255,255,0.1)',
    border: '0.5px solid rgba(255,255,255,0.2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', transition: 'background 0.2s',
  },
  wishActive: {
    background: 'rgba(226,75,74,0.2)',
    borderColor: 'rgba(226,75,74,0.5)',
  },
  productImg: {
    width: 140, height: 140, objectFit: 'contain',
    filter: 'drop-shadow(0 10px 24px rgba(0,0,0,0.5))',
    transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
  },
  categoryWrap: {
    display: 'flex', alignItems: 'center', gap: 8,
  },
  categoryPill: {
    fontSize: 9, fontWeight: 700, letterSpacing: '0.12em',
    textTransform: 'uppercase', color: '#AFA9EC',
    background: 'rgba(83,74,183,0.25)',
    border: '0.5px solid rgba(83,74,183,0.4)',
    padding: '3px 9px', borderRadius: 20,
  },
  productId: { fontSize: 10, color: 'rgba(255,255,255,0.3)' },

  // RIGHT col
  detailCol: {
    flex: 1, minWidth: 240, padding: '24px 24px 20px',
    display: 'flex', flexDirection: 'column', gap: 0,
  },
  title: {
    fontSize: 15, fontWeight: 700, color: '#1a1a2e',
    lineHeight: 1.35, margin: '0 0 10px', letterSpacing: '-0.01em',
  },
  ratingRow: {
    display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12,
  },
  stars: { display: 'flex', gap: 1 },
  ratingNum: { fontSize: 12, fontWeight: 600, color: '#1a1a2e' },
  reviewCount: { fontSize: 11, color: '#888' },

  priceRow: {
    display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14,
  },
  price: {
    fontSize: 24, fontWeight: 800, color: '#1a1a2e', letterSpacing: '-0.02em',
  },
  priceOld: {
    fontSize: 13, color: '#aaa', textDecoration: 'line-through', fontWeight: 300,
  },
  discountPill: {
    fontSize: 10, fontWeight: 700, color: '#993C1D',
    background: '#FAECE7', padding: '2px 7px', borderRadius: 10,
  },
  divider: { height: 0.5, background: 'rgba(0,0,0,0.08)', margin: '2px 0 14px' },

  tabs: { display: 'flex', gap: 3, marginBottom: 10 },
  tab: {
    padding: '5px 13px', borderRadius: 20, border: 'none',
    background: 'transparent', fontSize: 11, fontWeight: 500,
    color: '#888', cursor: 'pointer', transition: 'all 0.2s',
  },
  tabActive: {
    background: '#1a1a2e', color: '#fff',
  },
  tabContent: { minHeight: 72, marginBottom: 14 },
  description: {
    fontSize: 12, color: '#555', lineHeight: 1.7,
    margin: 0, fontWeight: 300,
  },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableRow: { borderBottom: '0.5px solid rgba(0,0,0,0.06)' },
  tdLabel: {
    padding: '6px 0', fontSize: 11, color: '#888',
    fontWeight: 400, width: '40%', textTransform: 'capitalize',
  },
  tdValue: {
    padding: '6px 0', fontSize: 11, color: '#1a1a2e',
    fontWeight: 500, textTransform: 'capitalize',
  },

  purchaseRow: {
    display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 14,
  },
  qtyBox: {
    display: 'flex', alignItems: 'center', gap: 0,
    border: '0.5px solid rgba(0,0,0,0.15)', borderRadius: 10, overflow: 'hidden',
  },
  qtyBtn: {
    width: 30, height: 34, border: 'none', background: '#f5f5f5',
    color: '#1a1a2e', fontSize: 16, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'background 0.15s',
  },
  qtyVal: {
    width: 30, textAlign: 'center', fontSize: 13,
    fontWeight: 700, color: '#1a1a2e',
  },
  btnAdd: {
    flex: 1, minWidth: 110, height: 34,
    background: '#1a1a2e', color: '#fff', border: 'none',
    borderRadius: 10, fontSize: 12, fontWeight: 600,
    letterSpacing: '0.02em', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 6, transition: 'background 0.22s, transform 0.18s',
  },
  btnAdded: { background: '#0F6E56' },
  btnOutline: {
    height: 34, padding: '0 14px',
    background: 'transparent', color: '#1a1a2e',
    border: '1.5px solid #1a1a2e', borderRadius: 10,
    fontSize: 12, fontWeight: 600, cursor: 'pointer',
    transition: 'background 0.2s, color 0.2s',
  },

  badges: {
    display: 'flex', gap: 8, flexWrap: 'wrap',
  },
  badge: {
    display: 'flex', alignItems: 'center', gap: 5,
    background: '#F7F7F5', borderRadius: 8,
    padding: '5px 10px', border: '0.5px solid rgba(0,0,0,0.07)',
  },
  badgeIcon: { fontSize: 12 },
  badgeLabel: { fontSize: 10, color: '#555', fontWeight: 500 },
}

// ── Keyframe CSS ─────────────────────────────────────────────────────────────
const css = `
  @keyframes spin { to { transform: rotate(360deg); } }
  .product-img:hover { transform: scale(1.06) translateY(-4px); }
  .wish-btn:hover { background: rgba(255,255,255,0.18) !important; }
  .tab-btn:hover:not([style*="background: rgb(26"]) { background: #f0f0f0 !important; color: #1a1a2e !important; }
  .btn-add:hover { opacity: 0.88; transform: scale(1.02); }
  .btn-outline:hover { background: #1a1a2e !important; color: #fff !important; }
  @media (max-width: 700px) {
    .detail-col { padding: 24px 20px !important; }
  }
`

export default ProductDetails