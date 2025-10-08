"use client";
import Sidebar from "../../components/Sidebar";
import AuthGuard from "../../components/AuthGuard";

export default function DashboardLayout({ children }) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-[var(--oma-cream)] text-gray-800">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </AuthGuard>
  );
}
