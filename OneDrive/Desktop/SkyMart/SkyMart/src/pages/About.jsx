import React from 'react'

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-100 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl border border-white/60 bg-white/80 p-8 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">About SkyMart</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Shopping made simple, fast, and smart</h1>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
            SkyMart is built to make online shopping effortless. We focus on clean product discovery, smooth checkout,
            and a premium experience from first click to final order.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl">
            <p className="text-2xl font-bold text-slate-900">50k+</p>
            <p className="mt-1 text-sm text-slate-600">Happy shoppers</p>
          </div>
          <div className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl">
            <p className="text-2xl font-bold text-slate-900">10k+</p>
            <p className="mt-1 text-sm text-slate-600">Products available</p>
          </div>
          <div className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl">
            <p className="text-2xl font-bold text-slate-900">24/7</p>
            <p className="mt-1 text-sm text-slate-600">Customer support</p>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-slate-900">Our mission</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              We want everyone to enjoy a secure, transparent, and delightful online shopping experience with trusted
              products at great prices.
            </p>
          </div>
          <div className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-slate-900">Why choose us</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Fast delivery and reliable order tracking</li>
              <li>Curated products with quality checks</li>
              <li>Simple returns and responsive support</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About
