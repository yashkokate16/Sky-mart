import React, { useContext, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import CartComponent from '../components/CartComponent'

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

const Cart = () => {
  const { cartItems, setCartItems } = useContext(CartContext)

  const subtotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        const price = Number(item.price) || 0
        const qty = Number(item.qty) || 1
        return sum + price * qty
      }, 0),
    [cartItems]
  )

  const shipping = subtotal > 0 ? 7.99 : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const updateQty = (index, delta) => {
    setCartItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item
        const currentQty = Number(item.qty) || 1
        const nextQty = Math.min(Math.max(currentQty + delta, 1), 99)
        return { ...item, qty: nextQty }
      })
    )
  }

  const removeItem = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index))
  }

  const clearCart = () => {
    setCartItems([])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">SkyMart</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Your Cart</h1>
            <p className="mt-2 text-sm text-slate-600">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} ready for checkout.
            </p>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Clear cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-3xl border border-white/60 bg-white/80 p-10 text-center shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <span className="text-2xl">🛒</span>
            </div>
            <h2 className="text-xl font-semibold text-slate-900">Your cart is empty</h2>
            <p className="mt-2 text-sm text-slate-600">Add products to see them here.</p>
            <Link
              to="/dashboard"
              className="mt-6 inline-block rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {cartItems.map((item, idx) => (
                <CartComponent
                  key={`${item.id ?? item.name ?? 'item'}-${idx}`}
                  item={item}
                  onIncrease={() => updateQty(idx, 1)}
                  onDecrease={() => updateQty(idx, -1)}
                  onRemove={() => removeItem(idx)}
                />
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:sticky lg:top-6">
              <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Shipping</span>
                  <span>{formatCurrency(shipping)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Tax</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="my-3 h-px bg-slate-200" />
                <div className="flex items-center justify-between text-base font-bold text-slate-900">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
              <button className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
