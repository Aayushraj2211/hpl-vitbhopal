"use client";

import { Search, X } from "lucide-react";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBox({ value, onChange }: SearchBoxProps) {
  return (
    <div className="relative w-full max-w-[240px]">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-white/50"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search sport..."
        aria-label="Search sports and events"
        className="w-full rounded-full border border-white/15 bg-white/5 py-2 pr-8 pl-9 text-xs font-medium text-white placeholder:text-white/40 backdrop-blur-md transition-colors focus:border-lime-accent focus:outline-none focus:ring-1 focus:ring-lime-accent"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-2.5 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
