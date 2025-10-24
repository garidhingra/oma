"use client";

import LogoutButton from "@/components/LogoutButton";

export default function MemberLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--oma-cream)] text-[#2F2F2F]">
      {/* 🌿 Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold text-[var(--oma-sage)]">
            One Meal Apart
          </span>
          <span className="text-sm text-gray-500">Member</span>
        </div>

        {/* Logout button */}
        <div className="w-[120px] flex justify-end">
          <LogoutButton />
        </div>
      </header>

      {/* 🌿 Main page content */}
      <main className="flex-1">{children}</main>

      {/* 🌿 Footer */}
      <footer className="text-center text-xs text-gray-400 py-6">
        © 2025 One Meal Apart · All rights reserved 🌿
      </footer>
    </div>
  );
}
