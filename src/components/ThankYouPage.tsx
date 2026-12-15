import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { SELAR_AFFILIATE_URL } from '../data/story';
import { CountdownTime } from '../types';

export const ThankYouPage: React.FC = () => {
  // Primary user-provided image
  const userPhotoUrl = 'https://i.ibb.co/ynGFR55P/images.jpg';
  // Fallback image
  const fallbackPhotoUrl = '/src/assets/images/naval_portrait_1797179752180.jpg';

  const [imgSrc, setImgSrc] = useState(userPhotoUrl);

  // Countdown timer matching the optin page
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

  const handleOpenSystem = () => {
    window.open(SELAR_AFFILIATE_URL, '_blank', 'noopener,noreferrer');
  };

  const scrollToGuaranteeTerms = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('guarantee-terms');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-funnel-radial text-slate-100 flex flex-col justify-between selection:bg-[#d4af37] selection:text-black">
      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 py-10 sm:py-14 max-w-2xl mx-auto text-center">
        {/* [TOP — confirmation headline] */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight sm:leading-snug font-display mb-4">
          🎉 You're In! Your Spot in The First $1,000 Challenge Is Saved.
        </h1>

        {/* [Subheadline] */}
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto">
          Check your inbox — your challenge details are on the way. But don't wait for the email: your next step is right below.
        </p>

        {/* [IMMEDIATE NEXT STEP — right here, above the story, impossible to miss] */}
        <div className="mb-4">
          <span className="inline-flex items-center gap-1.5 text-amber-300 text-xs sm:text-sm font-bold tracking-wide uppercase bg-[#0c2e1f] px-4 py-2 rounded-full border border-amber-500/40 animate-bounce">
            👇 TAP / CLICK MY PICTURE BELOW TO UNLOCK THE SYSTEM 👇
          </span>
        </div>

        {/* [Photo in circle] */}
        <div className="mb-4 flex flex-col items-center">
          <div
            onClick={handleOpenSystem}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleOpenSystem();
              }
            }}
            className="group relative cursor-pointer focus:outline-none"
            title="Click my picture to unlock the system"
          >
            {/* Glowing animated halo */}
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 via-emerald-400 to-amber-500 rounded-full blur-md opacity-80 group-hover:opacity-100 transition duration-300 group-hover:scale-105 animate-pulse" />

            {/* Circular Image Container */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-amber-400 shadow-2xl bg-[#05170f] transition-transform duration-300 group-hover:scale-105 active:scale-95">
              <img
                src={imgSrc}
                alt="Naval — Emmanuel Ifenna Nsodukwa"
                className="w-full h-full object-cover object-top transition duration-300 group-hover:scale-110"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (imgSrc !== fallbackPhotoUrl) {
                    setImgSrc(fallbackPhotoUrl);
                  }
                }}
              />

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                <Sparkles className="w-6 h-6 text-amber-300 mb-1 animate-spin" />
                <span className="text-white font-extrabold text-xs uppercase tracking-wider bg-red-600 px-3.5 py-1.5 rounded-full shadow text-center">
                  CLICK TO UNLOCK
                </span>
              </div>
            </div>
          </div>

          {/* [Name] */}
          <h2 className="text-base sm:text-lg font-bold text-amber-300 font-display mt-3">
            Naval — Emmanuel Ifenna Nsodukwa
          </h2>
        </div>

        {/* [Warm greeting / Short intro] */}
        <div className="w-full bg-[#071d13] border border-[#1b4b34] rounded-2xl p-5 sm:p-6 mb-6 shadow-xl text-left">
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-sans">
            Hey, I'm Naval. I failed my exams, was told I'd never make it, and spent 6 months drowning in courses that led nowhere — until one real idea rearranged everything. Now I'm handing you the same system plus a 3-month challenge so you actually finish it. You're one real idea away from changing everything.
          </p>
        </div>

        {/* [CTA Button 1] */}
        <div className="w-full max-w-md mb-4">
          <button
            onClick={handleOpenSystem}
            className="w-full bg-[#b81d24] hover:bg-[#cf232c] text-white font-extrabold text-sm sm:text-base py-4 px-6 rounded-lg shadow-2xl transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 border border-red-500/50 glow-red uppercase tracking-wider cursor-pointer"
          >
            <span>CLICK TO SEE THE SYSTEM</span>
            <ArrowRight className="w-5 h-5 text-white stroke-[2.5]" />
          </button>
        </div>

        {/* [ONE INSTRUCTION — replaces the competing "check email" line] */}
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-8 max-w-md mx-auto">
          Tap the button above to unlock the system now. I'll also email you backup details so you don't lose it.
        </p>

        {/* [BELOW — what to expect, short block] */}
        <section className="w-full text-left bg-[#071d13] border border-[#1b4b34] rounded-2xl p-6 sm:p-8 mb-8 shadow-xl">
          <h3 className="text-base sm:text-lg font-bold font-display text-white mb-4">
            Here's how this works:
          </h3>

          <ol className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed list-decimal list-outside ml-5">
            <li>
              <strong className="text-white">Unlock the system</strong> — Bruno's 0–$2K Affiliate Marketing Blueprint (₦35,000) is the engine.
            </li>
            <li>
              <strong className="text-white">Join the Challenge</strong> — my 3-month accountability layer runs on top of it.
            </li>
            <li>
              <strong className="text-white">Do the work</strong> — follow the steps, run your ads, document Day 1–90.
            </li>
            <li>
              <strong className="text-amber-300 font-bold">Hit $1,000 — or get double back</strong> — if you complete the 90 days and don't make your first $1,000 online, we refund double what you paid for the blueprint (₦35,000 → ₦70,000). Full terms:{' '}
              <a
                href="#guarantee-terms"
                onClick={scrollToGuaranteeTerms}
                className="text-amber-400 underline hover:text-amber-300 font-semibold cursor-pointer"
              >
                [GUARANTEE TERMS LINK]
              </a>
            </li>
          </ol>
        </section>

        {/* [COUNTDOWN — near the CTA] */}
        <div className="w-full flex flex-col items-center mb-6">
          <p className="text-[#e2b755] font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">
            Christmas Edition · Limited Until January 1st
          </p>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-md mb-6">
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

          {/* [CTA Button 2] */}
          <div className="w-full max-w-md">
            <button
              onClick={handleOpenSystem}
              className="w-full bg-[#b81d24] hover:bg-[#cf232c] text-white font-extrabold text-sm sm:text-base py-4 px-6 rounded-lg shadow-2xl transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 border border-red-500/50 glow-red uppercase tracking-wider cursor-pointer"
            >
              <span>CLICK TO SEE THE SYSTEM</span>
              <ArrowRight className="w-5 h-5 text-white stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Sign-off & PS */}
        <div className="text-left w-full max-w-md mx-auto mb-8 space-y-1 text-sm sm:text-base">
          <p className="text-amber-300 font-semibold">
            Dream Big, Market Smart.
          </p>
          <p className="text-white font-bold">
            Naval (Emmanuel Ifenna Nsodukwa)
          </p>
          <p className="text-amber-400 font-medium pt-2">
            P.S. The system is on the other side of that button. Tap it now.
          </p>
        </div>
      </main>

      {/* [FOOTER — Terms & Conditions] */}
      <footer
        id="guarantee-terms"
        className="w-full bg-[#030d07] border-t border-[#0d2a1b] px-4 sm:px-6 py-10 text-slate-300 text-xs leading-relaxed"
      >
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider text-xs sm:text-sm pb-2 border-b border-[#123623]">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>The First $1,000 Challenge — Double-Your-Money-Back Guarantee (Terms)</span>
          </div>

          <ol className="space-y-3 list-decimal list-outside ml-4 text-slate-300">
            <li>
              <strong className="text-white">What's guaranteed.</strong> Complete the full 90-day First $1,000 Challenge as set out below and, if you have not made your first $1,000 online, we refund double the amount you paid for the 0–$2K Affiliate Marketing Blueprint (e.g. ₦35,000 → ₦70,000).
            </li>
            <li>
              <strong className="text-white">What "completing the challenge" means.</strong> You must submit full, detailed Day 1–Day 90 documentation showing every required step was taken — including running ads with dates and amount spent for each campaign, plus records of the actions, content, follow-ups, and resulting traffic/leads/sales activity.
            </li>
            <li>
              <strong className="text-white">How to claim.</strong> Email your complete Day 1–90 documentation within 7 days after Day 90. Late or incomplete submissions cannot be honored.
            </li>
            <li>
              <strong className="text-white">What doesn't qualify.</strong> Anyone who skipped required steps, did not run ads as instructed, or stopped following the system. This guarantees the system + your effort — not income without it.
            </li>
            <li>
              <strong className="text-white">Refund timeline.</strong> Approved refunds are paid within 3 days of verification.
            </li>
            <li>
              <strong className="text-white">Proof of purchase.</strong> You must show your original Blueprint payment confirmation.
            </li>
          </ol>

          <div className="pt-4 border-t border-[#0e2c1c] text-center text-slate-500 text-[11px]">
            © {new Date().getFullYear()} The First $1,000 Challenge · Naval (Emmanuel Ifenna Nsodukwa) · All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
