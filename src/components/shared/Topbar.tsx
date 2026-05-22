"use client";
// components/shared/Topbar.tsx

import Link from "next/link";

interface TopbarProps {
  title?: string;
}

export default function Topbar({ title = "Dashboard" }: TopbarProps) {
  return (
    <header className="topbar">
      {/* Mobile Logo */}
      <Link href="/dashboard" className="flex items-center gap-2 md:hidden">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
          </svg>
        </div>
        <span className="text-light-1 font-semibold text-[15px]">OutreachAI</span>
      </Link>

      {/* Page title (desktop) */}
      <h1 className="hidden md:block text-light-1 text-[18px] font-semibold">{title}</h1>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        {/* <button className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-dark-3 text-light-3 hover:text-light-1 transition-colors"> */}
          {/* <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-secondary-500" />
        </button> */}

        {/* Search */}
        <div className="hidden sm:flex searchbar w-64">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-light-4 flex-shrink-0">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search leads, campaigns..."
            className="searchbar_input flex-1 text-[13px]"
          />
        </div>

        {/* Avatar */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 cursor-pointer">
          <span className="text-[13px] font-semibold text-white">A</span>
        </div>
      </div>
    </header>
  );
}