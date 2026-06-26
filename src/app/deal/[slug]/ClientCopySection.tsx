'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { useToast } from '@/components/ui/toast';
import Button from '@/components/ui/button';

interface ClientCopySectionProps {
  code?: string;
  ctaUrl: string;
}

export default function ClientCopySection({ code, ctaUrl }: ClientCopySectionProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const handleCopy = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setRevealed(true);
      showToast(`Copied "${code}" to clipboard!`);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      {code && (
        <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400 font-display">
          Coupon Code & Redemption
        </span>
      )}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl w-full">
        {code ? (
          <div className="w-full flex-1">
            {revealed ? (
              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-between bg-white border border-dashed border-slate-200 hover:border-slate-400 text-slate-800 text-sm font-mono font-bold h-12 px-5 rounded-full transition-colors cursor-pointer select-all focus:outline-none"
                title="Click to copy code"
              >
                <span className="tracking-widest uppercase">{code}</span>
                {copied ? (
                  <span className="text-emerald-700 inline-flex items-center gap-1 text-xs font-sans font-bold">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Copied!</span>
                  </span>
                ) : (
                  <Copy className="w-4.5 h-4.5 text-slate-400" />
                )}
              </button>
            ) : (
              <button
                onClick={() => {
                  setRevealed(true);
                  handleCopy();
                }}
                className="w-full h-12 rounded-full font-display font-bold text-sm flex items-center justify-center cursor-pointer transition-colors button-glossy-lime button-sheen text-[#1a1a1a] relative overflow-hidden"
              >
                Reveal & Copy Code
              </button>
            )}
          </div>
        ) : (
          <div className="w-full flex-1">
            <p className="text-xs font-bold text-slate-500 leading-normal">
              No code required. Discount applied automatically at checkout.
            </p>
          </div>
        )}

        <a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-350 font-display font-bold text-sm transition-colors cursor-pointer"
        >
          <span>Redeem Offer</span>
          <ExternalLink className="w-4 h-4 text-slate-400" strokeWidth={2.5} />
        </a>
      </div>
    </div>
  );
}
