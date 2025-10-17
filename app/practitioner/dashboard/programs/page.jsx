"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { PlusCircle, Eye } from "lucide-react";

export default function ProgramsPage() {
  const supabase = createClientComponentClient();
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch programs after login
  useEffect(() => {
    const fetchPrograms = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      // For now, fetch from `programs` table (Week 8-ready)
      const { data, error } = await supabase
        .from("programs")
        .select("id, name, goal, created_at")
        .eq("clinician_id", user.id)
        .order("created_at", { ascending: false });

      if (error) console.error("Error fetching programs:", error);
      else setPrograms(data || []);
      setLoading(false);
    };

    fetchPrograms();
  }, [supabase]);

  return (
    <main className="p-6 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#6B8E7D]">
            My Programs
          </h1>
          <p className="text-gray-500 text-sm">
            Manage wellness programs and assign plans to members.
          </p>
        </div>

        <Link
          href="/practitioner/dashboard/programs/new"
          className="flex items-center gap-2 text-sm text-[#6B8E7D] hover:underline"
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
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <h2 className="font-medium text-[#6B8E7D]">{p.name}</h2>
                {p.goal && (
                  <p className="text-sm text-gray-600 mt-1">{p.goal}</p>
                )}
                <p className="text-sm text-gray-500 mt-1">
                  Created on {new Date(p.created_at).toLocaleDateString()}
                </p>
              </div>

              <Link
                href={`/practitioner/dashboard/programs/${p.id}`}
                className="mt-3 text-sm text-[#6B8E7D] flex items-center gap-1 hover:underline"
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
