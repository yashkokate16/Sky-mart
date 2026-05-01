import React from 'react'

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

const CartComponent = ({ item, onIncrease, onDecrease, onRemove }) => {
  const title = item.name || item.title || 'Product'
  const category = item.category || 'SkyMart item'
  const price = Number(item.price) || 0
  const qty = Number(item.qty) || 1
  const lineTotal = price * qty

  return (
    <article className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:p-5">
      <div className="flex gap-4">
        <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
          {item.image ? (
            <img src={item.image} alt={title} className="h-full w-full object-contain p-2" />
          ) : (
            <span className="text-xs font-semibold text-slate-500">No image</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-slate-900">{title}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">{category}</p>
            </div>
            <p className="text-right text-base font-bold text-slate-900">{formatCurrency(lineTotal)}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2">
              <button
                onClick={onDecrease}
                className="h-7 w-7 rounded-lg bg-slate-100 text-lg text-slate-700 transition hover:bg-slate-200"
              >
                -
              </button>
              <span className="min-w-5 text-center text-sm font-semibold text-slate-900">{qty}</span>
              <button
                onClick={onIncrease}
                className="h-7 w-7 rounded-lg bg-slate-100 text-lg text-slate-700 transition hover:bg-slate-200"
              >
                +
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500">{formatCurrency(price)} each</span>
              <button
                onClick={onRemove}
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default CartComponent

