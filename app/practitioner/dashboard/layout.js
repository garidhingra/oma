"use client";

import AuthGuard from "@/components/AuthGuard";
import ActiveLink from "@/components/ActiveLink";
import Breadcrumb from "@/components/Breadcrumb";
import LogoutButton from "@/components/LogoutButton";

export default function PractitionerLayout({ children }) {
  return (
    <AuthGuard allowedRoles={["clinician", "nutritionist", "coach"]}>
      <div className="min-h-screen bg-[var(--oma-cream)] text-gray-900">
        <div className="mx-auto flex max-w-7xl">
          {/* 🌿 Sidebar */}
          <aside className="hidden w-64 shrink-0 p-4 md:block">
            <div className="sticky top-4 space-y-2 rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-3 text-xs uppercase tracking-wider text-gray-500">
                Practitioner
              </div>
              <ActiveLink href="/practitioner/dashboard">Dashboard</ActiveLink>
              <ActiveLink href="/practitioner/dashboard/members">Members</ActiveLink>
              <ActiveLink href="/practitioner/dashboard/programs">Programs</ActiveLink>
              <ActiveLink href="/practitioner/dashboard/templates">Templates</ActiveLink>
            </div>
          </aside>

          {/* 🌿 Main Section */}
          <main className="flex-1 p-4 md:p-8">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold text-[var(--oma-sage)]">
                  One Meal Apart
                </h1>
                <Breadcrumb />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Practitioner</span>
                <LogoutButton />
              </div>
            </div>

            {/* 🌿 Mobile navigation */}
            <div className="mb-4 flex gap-2 md:hidden">
              <a
                className="rounded-xl border px-3 py-2"
                href="/practitioner/dashboard"
              >
                Dashboard
              </a>
              <a
                className="rounded-xl border px-3 py-2"
                href="/practitioner/dashboard/members"
              >
                Members
              </a>
              <a
                className="rounded-xl border px-3 py-2"
                href="/practitioner/dashboard/programs"
              >
                Programs
              </a>
              <a
                className="rounded-xl border px-3 py-2"
                href="/practitioner/dashboard/templates"
              >
                Templates
              </a>
            </div>

            {/* Page Content */}
            <div className="rounded-2xl bg-white p-4 shadow-sm md:p-6">
              {children}
            </div>

            {/* Footer */}
            <footer className="mt-6 text-center text-xs text-gray-400">
              © 2025 One Meal Apart · All rights reserved 🌿
            </footer>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
