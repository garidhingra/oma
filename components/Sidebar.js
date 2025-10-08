"use client";
import Link from "next/link";
import { useUserRole } from "../lib/useUserRole";
import LogoutButton from "./LogoutButton"; // ✅ Red logout button at bottom

export default function Sidebar() {
  const { role, loading } = useUserRole();

  return (
    <aside className="w-60 p-4 border-r border-black/10 bg-[var(--oma-cream)] h-screen flex flex-col justify-between">
      {/* Upper Section */}
      <div>
        <h2 className="text-lg font-semibold text-[var(--oma-sage)]">
          OMA · Clinician
        </h2>

        <p className="text-xs text-gray-500 mt-1">
          Logged in as:{" "}
          <span className="font-medium text-[var(--oma-sage)]">
            {loading ? "…" : role ?? "guest"}
          </span>
        </p>

        <nav className="flex flex-col gap-2 text-sm mt-6">
          <Link
            href="/dashboard"
            className="hover:text-[var(--oma-sage)] transition"
          >
            Dashboard
          </Link>
          <Link
            href="/dashboard/my-patients"
            className="hover:text-[var(--oma-sage)] transition"
          >
            My Patients
          </Link>

          {role === "admin" && (
            <>
              <Link
                href="/dashboard/all-patients"
                className="hover:text-[var(--oma-sage)] transition"
              >
                All Patients
              </Link>
              <Link
                href="/dashboard/templates"
                className="hover:text-[var(--oma-sage)] transition"
              >
                Templates
              </Link>
            </>
          )}

          {(role === "clinician" || role === "admin") && (
            <Link
              href="/dashboard/add-patient"
              className="hover:text-[var(--oma-sage)] transition"
            >
              Add Patient
            </Link>
          )}
        </nav>
      </div>

      {/* ✅ Red Logout Button */}
      <LogoutButton />
    </aside>
  );
}
