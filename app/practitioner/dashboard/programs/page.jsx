"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { PlusCircle, Eye } from "lucide-react";

export default function ProgramsPage() {
  const supabase = createClientComponentClient();
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPrograms() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      // ✅ Fetch with correct column names
      const { data, error } = await supabase
        .from("programs")
        .select("id, title, category, description, created_at")
        .eq("practitioner_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching programs:", error);
      } else {
        setPrograms(data || []);
      }
      setLoading(false);
    }

    fetchPrograms();
  }, [supabase]);

  return (
    <main className="p-6 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--oma-sage)]">
            My Programs
          </h1>
          <p className="text-gray-500 text-sm">
            Manage your wellness and nutrition programs.
          </p>
        </div>

        <Link
          href="/practitioner/dashboard/programs/new"
          className="flex items-center gap-2 text-sm text-[var(--oma-sage)] hover:underline"
        >
          <PlusCircle size={16} /> Create Program
        </Link>
      </header>

      {/* Program List */}
      {loading ? (
        <p className="text-gray-500">Loading programs...</p>
      ) : programs.length === 0 ? (
        <p className="text-gray-500">
          No programs yet — start by creating one 🌿
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs.map((p) => (
            <div
              key={p.id}
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div>
                <h2 className="font-medium text-[var(--oma-sage)]">
                  {p.title}
                </h2>
                <p className="text-sm text-gray-500 mt-1">{p.category}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(p.created_at).toLocaleDateString()}
                </p>
                {p.description && (
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                    {p.description}
                  </p>
                )}
              </div>

              <Link
                href={`/practitioner/dashboard/programs/${p.id}`}
                className="mt-3 text-sm text-[var(--oma-sage)] flex items-center gap-1 hover:underline"
              >
                <Eye size={14} /> View
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
