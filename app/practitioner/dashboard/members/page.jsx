"use client";

import Link from "next/link";
import { Users, PlusCircle } from "lucide-react";

export default function MembersPage() {
  const mockMembers = [
    { id: 1, name: "Riya Sharma", goal: "Weight Loss", status: "Active" },
    { id: 2, name: "Aarav Patel", goal: "Diabetes Control", status: "Paused" },
  ];

  return (
    <main className="min-h-screen bg-[var(--oma-cream)] p-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-[var(--oma-sage)] flex items-center gap-2">
          <Users size={22} /> My Members
        </h1>
        <Link
          href="/practitioner/members/new"
          className="text-sm flex items-center gap-2 text-[var(--oma-sage)] hover:underline"
        >
          <PlusCircle size={16} /> Add Member
        </Link>
      </header>

      {/* Description */}
      <p className="text-gray-600 mt-4">
        This section lists all your active members and their goals 🌿
      </p>

      {/* Member Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {mockMembers.map((m) => (
          <div
            key={m.id}
            className="oma-card p-4 flex flex-col justify-between hover:shadow-md transition"
          >
            <div>
              <h2 className="font-medium text-[var(--oma-sage)]">{m.name}</h2>
              <p className="text-sm text-gray-500">{m.goal}</p>
            </div>
            <span
              className={`mt-3 text-xs font-medium ${
                m.status === "Active"
                  ? "text-green-700 bg-green-100 px-2 py-0.5 rounded-full"
                  : "text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full"
              }`}
            >
              {m.status}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
