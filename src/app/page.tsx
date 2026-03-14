"use client";

import { useState } from "react";
import IntakeChat from "@/components/IntakeChat";

const SERVICES = [
  {
    name: "Driveways",
    desc: "Remove oil stains, tire marks, and years of grime.",
    icon: "🏠",
  },
  {
    name: "Patios & Walkways",
    desc: "Restore your outdoor living space to like-new condition.",
    icon: "🌿",
  },
  {
    name: "Decks",
    desc: "Prep for staining or just bring back the natural wood beauty.",
    icon: "🪵",
  },
  {
    name: "House Siding",
    desc: "Eliminate mold, algae, and dirt from your home's exterior.",
    icon: "🏡",
  },
  {
    name: "Fences",
    desc: "Make your fence look freshly installed again.",
    icon: "🔲",
  },
  {
    name: "Custom Jobs",
    desc: "Got something specific? We'll find the right pro for it.",
    icon: "✨",
  },
];

const STEPS = [
  {
    num: "1",
    title: "Tell Us What You Need",
    desc: "Answer a few quick tap-to-select questions about your project. Takes under 2 minutes.",
  },
  {
    num: "2",
    title: "Get Matched Instantly",
    desc: "We connect you with one vetted local pro who specializes in your exact job.",
  },
  {
    num: "3",
    title: "Receive Your Free Quote",
    desc: "Your pro reaches out within 24 hours with a personalized, no-obligation quote.",
  },
];

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    location: "Bellevue, WA",
    text: "Got a quote the same day and the job was done that weekend. So much easier than calling around!",
    rating: 5,
  },
  {
    name: "James K.",
    location: "Kirkland, WA",
    text: "I loved that I only heard from one company — not five different people blowing up my phone.",
    rating: 5,
  },
  {
    name: "Linda R.",
    location: "Redmond, WA",
    text: "My driveway looks brand new. The whole process from quote to completion was seamless.",
    rating: 5,
  },
];

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-40 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-green-700 flex items-center justify-center">
              <span className="text-white font-bold text-xs">CS</span>
            </div>
            <span
              className="text-xl font-bold text-green-900"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              CleanSlate
            </span>
          </div>
          <button
            onClick={() => setChatOpen(true)}
            className="bg-green-700 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-green-800 transition-colors"
          >
            Get Free Quote
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Serving Seattle &amp; Eastside
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-green-900 leading-tight mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Your Home Deserves
            <br />a Fresh Start
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Get a free pressure washing quote in under 2 minutes. We match you
            with one vetted local pro — no spam, no shared leads, just results.
          </p>
          <button
            onClick={() => setChatOpen(true)}
            className="bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-800 transition-all hover:shadow-lg hover:shadow-green-200 active:scale-[0.98]"
          >
            Get Your Free Quote →
          </button>
          <p className="text-sm text-gray-400 mt-4">
            No credit card needed. Takes under 2 minutes.
          </p>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-10 border-y border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-8 sm:gap-16 text-center">
            {[
              { value: "100%", label: "Exclusive Leads" },
              { value: "24hr", label: "Response Time" },
              { value: "Free", label: "No-Obligation Quotes" },
              { value: "Local", label: "Vetted Professionals" },
            ].map((badge) => (
              <div key={badge.label}>
                <p className="text-2xl font-bold text-green-700">
                  {badge.value}
                </p>
                <p className="text-sm text-gray-500 mt-1">{badge.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            className="text-3xl sm:text-4xl font-bold text-green-900 text-center mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            How It Works
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
            Three simple steps to a cleaner home. No phone tag, no hassle.
          </p>
          <div className="grid sm:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="text-center p-6 rounded-2xl bg-green-50 border border-green-100"
              >
                <div className="w-12 h-12 rounded-full bg-green-700 text-white flex items-center justify-center text-lg font-bold mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="font-semibold text-lg text-green-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-24 bg-green-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            className="text-3xl sm:text-4xl font-bold text-green-900 text-center mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            What We Clean
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
            From driveways to decks, our pros handle it all.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => (
              <div
                key={svc.name}
                className="bg-white p-6 rounded-2xl border border-green-100 hover:shadow-md transition-shadow"
              >
                <span className="text-3xl mb-3 block">{svc.icon}</span>
                <h3 className="font-semibold text-green-900 mb-1">
                  {svc.name}
                </h3>
                <p className="text-gray-500 text-sm">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why CleanSlate */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            className="text-3xl sm:text-4xl font-bold text-green-900 text-center mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Why Homeowners Choose CleanSlate
          </h2>
          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              {
                title: "One Pro, Not Five",
                desc: "Your lead goes to one vetted provider — no bidding wars, no spam calls.",
              },
              {
                title: "Truly Local",
                desc: "We only partner with pros who know your neighborhood and climate.",
              },
              {
                title: "No Obligation",
                desc: "Get your quote, compare, and decide on your own timeline. Zero pressure.",
              },
              {
                title: "2-Minute Process",
                desc: "Our tap-to-answer intake means you're done before your coffee gets cold.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-5 h-5 text-green-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-green-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-green-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            className="text-3xl sm:text-4xl font-bold text-green-900 text-center mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            What Homeowners Are Saying
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-white p-6 rounded-2xl border border-green-100"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-sm mb-4 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-sm text-green-900">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-400">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-24 bg-green-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready for a Cleaner Home?
          </h2>
          <p className="text-green-300 text-lg mb-8">
            Join hundreds of Seattle-area homeowners who found their perfect
            pressure washing pro through CleanSlate.
          </p>
          <button
            onClick={() => setChatOpen(true)}
            className="bg-white text-green-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-50 transition-all hover:shadow-lg active:scale-[0.98]"
          >
            Get Your Free Quote →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-green-950 text-green-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-green-700 flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">CS</span>
            </div>
            <span className="text-sm text-green-300">
              CleanSlate &copy; {new Date().getFullYear()}
            </span>
          </div>
          <p className="text-xs text-green-500">
            Serving Seattle, Bellevue, Kirkland, Redmond &amp; surrounding areas
          </p>
        </div>
      </footer>

      {/* Chat Modal */}
      {chatOpen && <IntakeChat onClose={() => setChatOpen(false)} />}
    </>
  );
}
