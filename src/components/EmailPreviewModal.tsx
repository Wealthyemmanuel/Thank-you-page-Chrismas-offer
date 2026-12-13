import React from 'react';
import { X, Mail, CheckCircle2, AlertTriangle, ShieldCheck, ExternalLink } from 'lucide-react';
import { SELAR_AFFILIATE_URL } from '../data/story';

interface EmailPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
  userName?: string;
}

export const EmailPreviewModal: React.FC<EmailPreviewModalProps> = ({
  isOpen,
  onClose,
  userEmail,
  userName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#081e14] border border-[#1f5739] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#0b281b] px-6 py-4 border-b border-[#1f5739] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-300 flex items-center justify-center border border-amber-400/30">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                Inbox Verification Guide
              </h3>
              <p className="text-xs text-slate-400">
                Here is what to search for in your email application
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Simulated Inbox View */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* Search Bar Tip */}
          <div className="bg-[#05140d] border border-amber-500/30 rounded-xl p-3.5 flex items-start gap-3 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-slate-300">
              <strong className="text-amber-300 block mb-0.5">
                Can't find it in your Primary folder?
              </strong>
              Check your <strong className="text-white">Promotions</strong> or{' '}
              <strong className="text-white">Spam / Junk</strong> folder and drag it to
              Primary. Subject line:{' '}
              <span className="text-amber-200 underline font-mono text-[11px]">
                [Access Granted] Your Winter $1K Challenge Blueprint & Next Steps
              </span>
            </div>
          </div>

          {/* Email Card Mockup */}
          <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden text-slate-200 shadow-inner">
            <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">From:</span>
                <span className="font-semibold text-white">
                  Emmanuel Naval &lt;naval@internetwealthtraining.com&gt;
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">To:</span>
                <span className="text-amber-300 font-mono">
                  {userEmail || 'you@yourbestemail.com'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Subject:</span>
                <span className="font-bold text-white">
                  [Access Granted] Your Winter $1K Challenge Blueprint & Next Steps
                </span>
              </div>
            </div>

            <div className="p-5 text-xs sm:text-sm leading-relaxed space-y-3 font-sans">
              <p>Hey {userName || 'there'},</p>
              <p>
                Congratulations on taking the first step. You are officially in the
                Winter $1K Challenge cohort.
              </p>
              <p>
                As promised, here is the immediate instruction: Before we kick off the
                first live campaign breakdown, you must see this secret system.
              </p>
              <div className="py-2">
                <a
                  href={SELAR_AFFILIATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase px-4 py-2.5 rounded-lg shadow-md transition-colors"
                >
                  <span>Click Here To See This Secret System</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <p>
                Save this email address as a VIP / Whitelisted contact so future challenge
                announcements and cohort training links don't get filtered out.
              </p>
              <p className="pt-2 text-slate-400 italic">
                Dream Big, Market Smart,
                <br />
                <strong className="text-slate-200 font-semibold not-italic">
                  Emmanuel Ifenna Nsodukwa (Naval)
                </strong>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#0b281b] px-6 py-3.5 border-t border-[#1f5739] flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Instant delivery underway
          </span>
          <button
            onClick={onClose}
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-colors"
          >
            Got It, Back to Page
          </button>
        </div>
      </div>
    </div>
  );
};
