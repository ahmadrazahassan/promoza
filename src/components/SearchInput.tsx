'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ChevronRight } from 'lucide-react';
import { BRANDS } from '@/lib/content';

export const SearchInput: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<typeof BRANDS>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut '/' to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInputFocused = activeEl && (
        activeEl.tagName === 'INPUT' || 
        activeEl.tagName === 'TEXTAREA' || 
        activeEl.getAttribute('contenteditable') === 'true'
      );
      if (e.key === '/' && !isInputFocused) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    
    if (val.trim().length > 0) {
      const filtered = BRANDS.filter((brand) =>
        brand.name.toLowerCase().includes(val.toLowerCase()) ||
        brand.category.toLowerCase().includes(val.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowDropdown(true);
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/deals?q=${encodeURIComponent(query.trim())}`);
      setShowDropdown(false);
    }
  };

  const handleSuggestionClick = (brandSlug: string) => {
    router.push(`/brand/${brandSlug}`);
    setShowDropdown(false);
    setQuery('');
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto z-30 font-display">
      <form onSubmit={handleSubmit} className="relative flex items-center bg-white rounded-full border border-[#43464d]/15 focus-within:border-[#43464d]/30 focus-within:ring-4 focus-within:ring-[#43464d]/5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] h-16 p-2.5 transition-all">
        <div className="pl-3 text-[#43464d]/40 shrink-0">
          <Search className="w-5.5 h-5.5" strokeWidth={2.5} />
        </div>
        <input
          suppressHydrationWarning
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => query.trim().length > 0 && setShowDropdown(true)}
          placeholder="Search for a brand (e.g. Cursor, Gemini, Midjourney...)"
          className="w-full bg-transparent pl-3.5 pr-36 text-sm sm:text-base font-semibold text-dark-surface focus:outline-none placeholder-[#43464d]/40"
        />

        {/* Keyboard shortcut indicator */}
        <div className="hidden sm:flex items-center absolute right-32 top-1/2 -translate-y-1/2 bg-[#f1f1f1] px-2.5 py-1 rounded-md border border-[#43464d]/10 select-none pointer-events-none">
          <span className="text-[10px] font-bold text-[#43464d]/50 font-mono">/</span>
        </div>

        <button
          type="submit"
          className="absolute right-2 top-2 bottom-2 bg-[#1a1a1a] hover:bg-neutral-800 text-white font-display font-extrabold text-xs px-6 rounded-full cursor-pointer transition-all active:scale-95 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
        >
          Search
        </button>
      </form>

      {/* Autocomplete Dropdown */}
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#43464d]/10 rounded-2xl shadow-xl overflow-hidden z-40 max-h-60 overflow-y-auto">
          <ul className="divide-y divide-[#43464d]/5">
            {suggestions.map((brand) => (
              <li key={brand.slug}>
                <button
                  onClick={() => handleSuggestionClick(brand.slug)}
                  className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#f1f1f1] text-left transition-colors cursor-pointer group"
                >
                  <div>
                    <span className="text-sm font-bold text-dark-surface block font-display">
                      {brand.name}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#43464d]/50">
                      {brand.category}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#43464d]/40 group-hover:text-dark-surface group-hover:translate-x-0.5 transition-all" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
export default SearchInput;
