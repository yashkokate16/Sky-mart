import React from 'react'

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-100 px-4 py-10">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_380px]">
        <section className="rounded-3xl border border-white/60 bg-white/80 p-8 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Contact SkyMart</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">We are here to help</h1>
          <p className="mt-3 text-sm text-slate-600">
            Have a question about orders, returns, or products? Send us a message and our team will get back to you.
          </p>

          <form className="mt-8 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="subject">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="How can we help?"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="Write your message..."
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Send message
            </button>
          </form>
        </section>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-slate-900">Support</h2>
            <p className="mt-3 text-sm text-slate-600">support@skymart.com</p>
            <p className="mt-1 text-sm text-slate-600">+1 (800) 555-0199</p>
          </div>

          <div className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-slate-900">Office</h2>
            <p className="mt-3 text-sm text-slate-600">
              120 Market Street
              <br />
              San Francisco, CA
              <br />
              United States
            </p>
          </div>

          <div className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-slate-900">Business hours</h2>
            <p className="mt-3 text-sm text-slate-600">Mon - Fri: 9:00 AM - 6:00 PM</p>
            <p className="mt-1 text-sm text-slate-600">Sat: 10:00 AM - 4:00 PM</p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Contact
