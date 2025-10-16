"use client";

// ✅ Temporary layout without Sidebar (we’ll re-add in Week 8)
import AuthGuard from "../../../components/AuthGuard";

export default function DashboardLayout({ children }) {
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <main className="flex-1 bg-[#F9FAF9]">{children}</main>
      </div>
    </AuthGuard>
  );
}
