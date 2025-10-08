"use client";
import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Check } from "lucide-react";

export default function DashboardPage() {
  // ✅ Initialize Supabase client
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Load clinician & their patients
  useEffect(() => {
    async function loadPatients() {
      setLoading(true);
      const { data, error: patientError } = await supabase
        .from("patients_with_plan")
        .select("*");

      if (patientError) {
        console.error("Error fetching patients:", patientError.message);
      } else {
        console.log("Fetched patients:", data);
        setPatients(data || []);
      }
      setLoading(false);
    }

    loadPatients();
  }, [supabase]);

  // ✅ Small badge component
  function PlanBadge({ hasPlan }) {
    if (!hasPlan) return null;
    return (
      <span className="oma-badge inline-flex items-center gap-1">
        <Check size={14} /> Plan Assigned
      </span>
    );
  }

  // ✅ UI
  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-semibold text-[var(--oma-sage)]">
        Dashboard
      </h1>

      {loading ? (
        <p className="text-gray-500">Loading patients...</p>
      ) : patients.length === 0 ? (
        <p className="text-gray-500">No patients found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {patients.map((p) => (
            <div key={p.id} className="oma-card p-4">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-medium text-gray-800">
                  {p.name || "Unnamed Patient"}
                </h2>
                <PlanBadge hasPlan={p.has_plan} />
              </div>
              <p className="text-sm text-gray-600">
                Age: {p.age || "-"} | Gender: {p.gender || "-"}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Added:{" "}
                {p.created_at
                  ? new Date(p.created_at).toLocaleDateString()
                  : "-"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
