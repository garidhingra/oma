"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { PlusCircle, Eye } from "lucide-react";

export default function ProgramsPage() {
  const supabase = createClientComponentClient();
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🩵 Fetch clinician programs dynamically
  useEffect(() => {
    const fetchPrograms = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("diet_templates") // ⚠️ Replace with "programs" later
        .select("id, name, created_at")
        .eq("clinician_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading programs:", error);
      } else {
        setPrograms(data || []);
      }

      setLoading(false);
    };

    fetchPrograms();
  }, [supabase]);

  return (
    <main className="p-6 space-y-4 bg-[var(--oma-cream)] min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-[var(--oma-sage)]">
          My Programs
        </h1>

        <Link
          href="/practitioner/programs/new"
          className="flex items-center gap-2 text-sm text-[var(--oma-sage)] hover:text-[var(--oma-gold)] transition"
        >
          <PlusCircle size={16} /> Create Program
        </Link>
      </header>

      {/* Body */}
      {loading ? (
        <p className="text-gray-500">Loading programs...</p>
      ) : programs.length === 0 ? (
        <p className="text-gray-500">
          No programs created yet. Add your first one to get started!
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs.map((p) => (
            <div
              key={p.id}
              className="oma-card p-4 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <h2 className="font-medium text-[var(--oma-sage)]">{p.name}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Created on {new Date(p.created_at).toLocaleDateString()}
                </p>
              </div>

              <Link
                href={`/practitioner/templates/${p.id}`}
                className="mt-3 text-sm text-[var(--oma-sage)] flex items-center gap-1 hover:text-[var(--oma-gold)] transition"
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
