import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'


const ProductCard = ({ product }) => {

    
    let { cartItems, setCartItems } = useContext(CartContext)


  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [wishlisted, setWishlisted] = useState(false)

  if (!product) return <p>Loading...</p>

  let navigate = useNavigate()

  const {
    image,
    name,
    category,
    price,
    originalPrice,
    description,
    badge,
    reviews,
    rating,
  } = product

  // rating can be a plain number OR { rate: 4.8, count: 2100 }
  const ratingValue = typeof rating === 'object' ? rating?.rate ?? 0 : rating ?? 0
  const reviewCount = typeof rating === 'object' ? rating?.count ?? reviews ?? 0 : reviews ?? 0

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0

  const handleAddToCart = () => { if (!added) setAdded(true);
    // navigate(`/dashboard/cart`, { state: { product, qty } });
    setCartItems((prev) => [...prev, {...product, qty}])
    console.log(cartItems)

   }
  const handleRemove = () => { setAdded(false); setQty(1) }
  const handleQtyChange = (delta) => {
    setQty((q) => Math.min(Math.max(q + delta, 1), 99))
    if (added) setAdded(false)
  }

  return (
    <div style={styles.shell}>
      <div style={styles.card}>

        {/* Image Section */}
        <div style={styles.imgWrap}>
          {badge && <span style={styles.badge}>{badge}</span>}

          <button
            style={{ ...styles.wishlistBtn, ...(wishlisted ? styles.wishlistActive : {}) }}
            onClick={() => setWishlisted((w) => !w)}
            title="Wishlist"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? '#E24B4A' : 'none'}>
              <path
                d="M12 21C12 21 3 14.5 3 8.5C3 5.42 5.42 3 8.5 3C10.24 3 11.91 3.81 13 5.08C14.09 3.81 15.76 3 17.5 3C20.58 3 23 5.42 23 8.5C23 14.5 14 21 12 21Z"
                stroke={wishlisted ? '#E24B4A' : 'rgba(255,255,255,0.7)'}
                strokeWidth="1.5"
              />
            </svg>
          </button>

          {image && (
            <img onClick={() => navigate(`/dashboard/product/details/${product.id}`)}
              src={image}
              alt={name}
              style={styles.productImg}
              onError={(e) => { e.target.style.display = 'none' }}
            />
          )}
        </div>

        {/* Info Section */}
        <div style={styles.info}>
          <div style={styles.metaRow}>
            {category && <span style={styles.category}>{category}</span>}
            {ratingValue > 0 && (
              <span style={styles.rating}>
                <span style={styles.star}>★</span>
                <strong style={styles.ratingVal}>{ratingValue}</strong>
                {reviewCount > 0 && (
                  <span style={styles.ratingCount}>
                    ({reviewCount >= 1000 ? (reviewCount / 1000).toFixed(1) + 'k' : reviewCount})
                  </span>
                )}
              </span>
            )}
          </div>
          {name && <h2 style={styles.productName}>{name}</h2>}
          {description && <p className='line-clamp-1' style={styles.productDesc}>{description}</p>}
        </div>

        {/* Price Section */}
        <div style={styles.priceRow}>
          <span style={styles.price}>${price}</span>
          {originalPrice && originalPrice !== price && (
            <span style={styles.priceOld}>${originalPrice}</span>
          )}
          {discount > 0 && (
            <span style={styles.discountBadge}>{discount}% off</span>
          )}
        </div>

        {/* Qty Section */}
        <div style={styles.qtyRow}>
          <span style={styles.qtyLabel}>Quantity</span>
          <div style={styles.qtyControls}>
            <button style={styles.qtyBtn} onClick={() => handleQtyChange(-1)}>−</button>
            <span style={styles.qtyVal}>{qty}</span>
            <button style={styles.qtyBtn} onClick={() => handleQtyChange(1)}>+</button>
          </div>
        </div>

        <div style={styles.divider} />

        {/* Action Buttons */}
        <div style={styles.actions}>
          <button
            style={{ ...styles.btnAdd, ...(added ? styles.btnAdded : {}) }}
            onClick={handleAddToCart}
          >
            {added ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            {added ? `${qty > 1 ? qty + ' ' : ''}Added!` : 'Add to Cart'}
          </button>

          <button style={styles.btnRemove} onClick={handleRemove} title="Remove">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  )
}

const styles = {
  shell: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2.5rem 1rem',
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },
  card: {
    width: 320,
    background: '#fff',
    borderRadius: 24,
    border: '0.5px solid rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1)',
    boxShadow: '0 4px 40px rgba(0,0,0,0.08)',
  },
  imgWrap: {
    position: 'relative',
    width: '100%',
    height: 260,
    // background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  badge: {
    position: 'absolute',
    top: 14,
    left: 14,
    zIndex: 2,
    background: '#0f3460',
    border: '0.5px solid rgba(83,74,183,0.5)',
    color: '#AFA9EC',
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    padding: '5px 10px',
    borderRadius: 20,
  },
  wishlistBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 2,
    width: 34,
    height: 34,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.08)',
    border: '0.5px solid rgba(255,255,255,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  wishlistActive: {
    background: 'rgba(226,75,74,0.15)',
    borderColor: 'rgba(226,75,74,0.4)',
  },
  productImg: {
    width: 180,
    height: 180,
    objectFit: 'contain',
    position: 'relative',
    zIndex: 1,
    // filter: 'drop-shadow(0 12px 32px rgba(0,0,0,0.5))',
    transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
  },
  info: {
    padding: '20px 20px 8px',
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  category: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#1D9E75',
    background: '#E1F5EE',
    padding: '3px 9px',
    borderRadius: 20,
  },
  rating: {
    display: 'flex',
    alignItems: 'center',
    gap: 3,
    fontSize: 12,
  },
  star: { color: '#EF9F27', fontSize: 11 },
  ratingVal: { fontWeight: 500, fontSize: 12, color: '#1a1a2e' },
  ratingCount: { fontSize: 12, color: '#888' },
  productName: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a1a2e',
    margin: '0 0 4px',
    lineHeight: 1.25,
    letterSpacing: '-0.01em',
  },
  productDesc: {
    fontSize: 13,
    color: '#888',
    margin: 0,
    lineHeight: 1.5,
    fontWeight: 300,
  },
  priceRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 8,
    padding: '12px 20px 0',
  },
  price: {
    fontSize: 26,
    fontWeight: 800,
    color: '#1a1a2e',
    letterSpacing: '-0.02em',
  },
  priceOld: {
    fontSize: 14,
    color: '#aaa',
    textDecoration: 'line-through',
    fontWeight: 300,
  },
  discountBadge: {
    fontSize: 11,
    fontWeight: 600,
    color: '#993C1D',
    background: '#FAECE7',
    padding: '2px 7px',
    borderRadius: 12,
  },
  qtyRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 20px',
  },
  qtyLabel: {
    fontSize: 12,
    color: '#888',
  },
  qtyControls: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: '50%',
    border: '0.5px solid rgba(0,0,0,0.15)',
    background: '#f5f5f5',
    color: '#1a1a2e',
    fontSize: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    lineHeight: 1,
  },
  qtyVal: {
    fontWeight: 700,
    fontSize: 15,
    color: '#1a1a2e',
    minWidth: 18,
    textAlign: 'center',
  },
  divider: {
    height: 0.5,
    background: 'rgba(0,0,0,0.08)',
    margin: '0 20px',
  },
  actions: {
    display: 'flex',
    gap: 10,
    padding: '16px 20px 20px',
  },
  btnAdd: {
    flex: 1,
    height: 44,
    background: '#1a1a2e',
    color: '#fff',
    border: 'none',
    borderRadius: 14,
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.02em',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    transition: 'background 0.22s, transform 0.18s',
  },
  btnAdded: {
    background: '#0F6E56',
  },
  btnRemove: {
    height: 44,
    width: 44,
    borderRadius: 14,
    border: '0.5px solid rgba(0,0,0,0.15)',
    background: '#f5f5f5',
    color: '#666',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'background 0.2s, color 0.2s',
  },
}

export default ProductCard