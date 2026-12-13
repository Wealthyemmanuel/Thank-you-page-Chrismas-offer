import React, { useState, useEffect } from 'react';
import { ChevronRight, Bell, Shield, Lock, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CountdownTime, LeadInfo } from '../types';

interface OptinPageProps {
  onOptinSuccess: (lead: LeadInfo) => void;
  onViewThankYouDirectly: () => void;
}

export const OptinPage: React.FC<OptinPageProps> = ({
  onOptinSuccess,
  onViewThankYouDirectly,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dynamic countdown timer towards target date
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 18,
    hours: 6,
    minutes: 39,
    seconds: 49,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowModal(false);
      onOptinSuccess({
        name: name.trim() || 'Champion',
        email: email.trim(),
        phone: phone.trim(),
        submittedAt: new Date().toISOString(),
      });
    }, 600);
  };

  return (
    <div className="min-h-screen bg-funnel-radial text-slate-100 flex flex-col justify-between selection:bg-[#d4af37] selection:text-black">
      {/* Top Banner Notice */}
      <div className="w-full bg-[#031109] py-2 px-4 border-b border-[#0d3321] text-center">
        <p className="text-xs text-slate-400">
          Viewing Opt-in Funnel Entry ·{' '}
          <button
            onClick={onViewThankYouDirectly}
            className="text-amber-400 underline hover:text-amber-300 font-medium ml-1"
          >
            Skip directly to Thank You Page &rarr;
          </button>
        </p>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12 max-w-2xl mx-auto text-center">
        {/* Kicker tag (Gold uppercase, from screenshot) */}
        <div className="mb-4">
          <span className="text-[#e2b755] font-bold text-xs sm:text-sm tracking-wider uppercase">
            CHRISTMAS EDITION · LIMITED UNTIL JANUARY 1ST...
          </span>
        </div>

        {/* Big Headline (Bold, prominent, from screenshot) */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight sm:leading-snug font-display mb-6">
          IN THE NEXT 60 SECONDS I AM GOING TO SHOW YOU A SECRET SYSTEM THAT YOU CAN START USING TO MAKE YOUR FIRST $1,000 ONLINE IN JUST 3 MONTHS OR I WILL GIVE YOU DOUBLE BACK YOUR MONEY.
        </h1>

        {/* Subtitle / Deadline */}
        <p className="text-[#d8b056] text-xs sm:text-sm font-medium mb-6">
          Offer Ends January 1, 2027 at Midnight
        </p>

        {/* Countdown Timer Block (matches screenshot dark emerald cards) */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-md mb-8">
          {/* Days */}
          <div className="bg-[#081e14] border border-[#164d35] rounded-xl p-3 sm:p-4 text-center shadow-lg">
            <span className="block text-2xl sm:text-3xl font-extrabold text-[#7bedba] font-mono tabular-nums leading-none">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="block text-[10px] sm:text-xs font-semibold text-[#a88d44] tracking-wider uppercase mt-1">
              DAYS
            </span>
          </div>

          {/* Hours */}
          <div className="bg-[#081e14] border border-[#164d35] rounded-xl p-3 sm:p-4 text-center shadow-lg">
            <span className="block text-2xl sm:text-3xl font-extrabold text-[#7bedba] font-mono tabular-nums leading-none">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="block text-[10px] sm:text-xs font-semibold text-[#a88d44] tracking-wider uppercase mt-1">
              HRS
            </span>
          </div>

          {/* Minutes */}
          <div className="bg-[#081e14] border border-[#164d35] rounded-xl p-3 sm:p-4 text-center shadow-lg">
            <span className="block text-2xl sm:text-3xl font-extrabold text-[#7bedba] font-mono tabular-nums leading-none">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="block text-[10px] sm:text-xs font-semibold text-[#a88d44] tracking-wider uppercase mt-1">
              MIN
            </span>
          </div>

          {/* Seconds */}
          <div className="bg-[#081e14] border border-[#164d35] rounded-xl p-3 sm:p-4 text-center shadow-lg">
            <span className="block text-2xl sm:text-3xl font-extrabold text-[#7bedba] font-mono tabular-nums leading-none">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="block text-[10px] sm:text-xs font-semibold text-[#a88d44] tracking-wider uppercase mt-1">
              SEC
            </span>
          </div>
        </div>

        {/* Big Crimson CTA Button (matches screenshot) */}
        <div className="w-full max-w-md">
          <button
            onClick={() => setShowModal(true)}
            className="w-full bg-[#b81d24] hover:bg-[#cf232c] text-white font-extrabold text-sm sm:text-base py-4 px-6 rounded-lg shadow-2xl transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 border border-red-500/50 glow-red uppercase tracking-wider"
          >
            <ChevronRight className="w-5 h-5 text-white stroke-[3]" />
            <span>CLICK HERE & TELL ME WHERE TO SEND THE SYSTEM</span>
          </button>

          {/* PS text below button */}
          <p className="text-xs text-slate-300 mt-4 leading-relaxed font-sans">
            <span className="text-amber-400 font-bold">Ps.</span> Use your best email so you don't miss any update on this challenge.
          </p>
        </div>
      </main>

      {/* Footer from screenshot */}
      <footer className="w-full py-8 text-center text-xs text-slate-400 border-t border-[#0d2a1b] px-4 space-y-2">
        <div className="flex items-center justify-center gap-2 text-[#d4af37] font-bold tracking-wider uppercase text-xs sm:text-sm">
          <Bell className="w-4 h-4 text-[#d4af37]" />
          <span>WINTER $1K CHALLENGE</span>
        </div>
        <p className="text-slate-400 text-[11px] sm:text-xs">
          Christmas Holiday Cohort · Double-Your-Money-Back Guarantee
        </p>
        <p className="text-slate-500 text-[11px]">Offer Closes Midnight January 1st</p>
        <div className="pt-2">
          <button
            onClick={() => alert('Your privacy is protected. We will never share or sell your contact information.')}
            className="text-amber-400/80 hover:text-amber-300 underline text-xs"
          >
            Privacy Policy
          </button>
        </div>
      </footer>

      {/* Lead Capture Modal when clicking the red CTA */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-[#071f14] border-2 border-amber-500/60 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-7 text-left">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                Reserved For You
              </span>
              <h3 className="text-xl font-bold font-display text-white mt-0.5">
                Where Should I Send The Secret System?
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Enter your details below to instantly access the system and reserve your spot.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maryrose / John"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#04120b] border border-[#1b5037] focus:border-amber-400 rounded-xl px-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Your Best Email Address <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#04120b] border border-[#1b5037] focus:border-amber-400 rounded-xl px-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  WhatsApp Number (Optional for cohort alerts)
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +234 80 1234 5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#04120b] border border-[#1b5037] focus:border-amber-400 rounded-xl px-3.5 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400 transition"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#b81d24] hover:bg-[#cf232c] text-white font-extrabold text-sm py-4 px-4 rounded-xl shadow-lg border border-red-500/60 flex items-center justify-center gap-2 transition duration-200 uppercase tracking-wider disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>RESERVING YOUR SPOT...</span>
                  ) : (
                    <>
                      <span>SUBMIT & UNLOCK THE SYSTEM</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>100% spam-free guarantee. Your data is protected.</span>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
