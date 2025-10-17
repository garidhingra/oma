"use client";
import AuthGuard from "../../../components/AuthGuard";
import LogoutButton from "../../../components/LogoutButton";

export default function DashboardLayout({ children }) {
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col bg-[var(--oma-cream)] text-[#2F2F2F]">
        {/* 🌿 OMA Header */}
        <header className="flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold text-[var(--oma-sage)]">
              One Meal Apart
            </span>
            <span className="text-sm text-gray-500">Practitioner</span>
          </div>
          <LogoutButton />
        </header>

        {/* 🌿 Main Page Content */}
        <main className="flex-1 p-8">{children}</main>

        {/* 🌿 Footer */}
        <footer className="text-center text-xs text-gray-400 py-6">
          © 2025 One Meal Apart · All rights reserved 🌿
        </footer>
      </div>
    </AuthGuard>
  );
}
