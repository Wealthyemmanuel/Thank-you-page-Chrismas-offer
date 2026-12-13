import React, { useState, useEffect } from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { NAVAL_STORY, SELAR_AFFILIATE_URL } from '../data/story';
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

  return (
    <div className="min-h-screen bg-funnel-radial text-slate-100 flex flex-col justify-between selection:bg-[#d4af37] selection:text-black">
      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 py-10 sm:py-14 max-w-2xl mx-auto text-center">
        {/* Kicker Tag */}
        <div className="mb-3">
          <span className="text-[#e2b755] font-bold text-xs sm:text-sm tracking-wider uppercase">
            🎉 CONGRATULATIONS · YOU ARE IN!
          </span>
        </div>

        {/* 1. Headline: Telling them they are in & to click photo to see the secret system */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight sm:leading-snug font-display mb-4">
          YOU'RE IN! NOW CLICK ON MY PICTURE BELOW TO SEE THIS SECRET SYSTEM
        </h1>

        {/* Subtext: Sit down, lock in, turn phone to DND, email notice, and immediate action */}
        <div className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-xl mx-auto space-y-2">
          <p className="text-amber-300 font-semibold text-base sm:text-lg">
            Sit down, lock in, and turn your phone to DND.
          </p>
          <p>
            I will send you more details on how to participate in this challenge directly to your email.
            <strong className="text-white block mt-1 font-semibold">
              But for now, click on my picture below to see this secret system!
            </strong>
          </p>
        </div>

        {/* 2. The Timer (Identical to the optin page) */}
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

        {/* 3. The Picture in a CIRCLE */}
        <div className="mb-6 flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs sm:text-sm font-bold tracking-wide uppercase mb-3 bg-[#0c2e1f] px-4 py-1.5 rounded-full border border-amber-500/40 animate-bounce">
            <span>👇 TAP / CLICK MY PICTURE TO REVEAL THIS SECRET SYSTEM 👇</span>
          </div>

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
            title="Click my picture to see this secret system"
          >
            {/* Glowing animated halo */}
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 via-emerald-400 to-amber-500 rounded-full blur-md opacity-80 group-hover:opacity-100 transition duration-300 group-hover:scale-105 animate-pulse" />

            {/* Circular Image Container */}
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-amber-400 shadow-2xl bg-[#05170f] transition-transform duration-300 group-hover:scale-105 active:scale-95">
              <img
                src={imgSrc}
                alt="Emmanuel Naval Nsodukwa - Click to see this secret system"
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
                  CLICK TO SEE THIS SECRET SYSTEM
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-amber-300 font-medium mt-2">
            Emmanuel Naval Nsodukwa
          </p>
        </div>

        {/* 4. Primary CTA Button (matches screenshot red CTA) */}
        <div className="w-full max-w-md mb-12">
          <button
            onClick={handleOpenSystem}
            className="w-full bg-[#b81d24] hover:bg-[#cf232c] text-white font-extrabold text-sm sm:text-base py-4 px-6 rounded-lg shadow-2xl transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 border border-red-500/50 glow-red uppercase tracking-wider"
          >
            <ChevronRight className="w-5 h-5 text-white stroke-[3]" />
            <span>CLICK HERE TO SEE THIS SECRET SYSTEM</span>
          </button>
        </div>

        {/* 5. Jump Straight Into The Intro (No titles/headers, just straight in) */}
        <section className="w-full text-left bg-[#071d13] border border-[#1b4b34] rounded-2xl p-6 sm:p-8 mb-8 shadow-xl">
          <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed font-sans">
            {NAVAL_STORY.paragraphs.map((p, idx) => (
              <p key={idx} className={idx === 0 ? 'text-amber-100 font-medium' : ''}>
                {p}
              </p>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#133c29]">
            <p className="text-amber-300 font-semibold text-sm">
              {NAVAL_STORY.signoff.motto}
            </p>
            <p className="text-white font-bold text-base mt-0.5">
              {NAVAL_STORY.signoff.signature}
            </p>
            <p className="text-xs text-amber-400 font-semibold mt-2">
              {NAVAL_STORY.signoff.ps}
            </p>
          </div>
        </section>

        {/* 6. Another CTA: "Then another cta ok" */}
        <div className="w-full max-w-md mb-8">
          <button
            onClick={handleOpenSystem}
            className="w-full bg-[#b81d24] hover:bg-[#cf232c] text-white font-extrabold text-sm sm:text-base py-4 px-6 rounded-lg shadow-2xl transition duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 border border-red-500/50 glow-red uppercase tracking-wider"
          >
            <ChevronRight className="w-5 h-5 text-white stroke-[3]" />
            <span>CLICK HERE TO SEE THIS SECRET SYSTEM</span>
          </button>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="w-full py-8 text-center text-xs text-slate-400 border-t border-[#0d2a1b] px-4 space-y-2">
        <div className="flex items-center justify-center gap-2 text-[#d4af37] font-bold tracking-wider uppercase text-xs sm:text-sm">
          <span>🔔 WINTER $1K CHALLENGE</span>
        </div>
        <p className="text-slate-400 text-[11px] sm:text-xs">
          Christmas Holiday Cohort · Double-Your-Money-Back Guarantee
        </p>
        <p className="text-slate-500 text-[11px]">
          Hosted by Emmanuel Ifenna Nsodukwa (Naval)
        </p>
      </footer>
    </div>
  );
};
