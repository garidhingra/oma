"use client";
import { useState, useEffect } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import OMAButton from "./OMAButton"; // ✅ import if you want to use it

export default function AssignPlanModal({ patient, onClose }) {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [assigning, setAssigning] = useState(false);

  useEffect(() => {
    const loadTemplates = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("diet_templates")
        .select("id, name, plan_json")
        .eq("clinician_id", user.id);

      if (error) console.error(error);
      else setTemplates(data || []);
      setLoading(false);
    };
    loadTemplates();
  }, [supabase]);

  const handleAssign = async () => {
    if (!selectedTemplate || !patient) return;
    setAssigning(true);

    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from("assigned_plans").insert({
      client_id: patient.id,
      clinician_id: user.id,
      plan_json: selectedTemplate.plan_json,
    });

    setAssigning(false);

    if (error) {
      console.error("Supabase insert error:", error);
      alert("❌ Error assigning plan");
    } else {
      alert(`✅ ${selectedTemplate.name} assigned to ${patient.name}`);
      router.refresh();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-[380px] relative z-60">
        <h2 className="text-lg font-semibold text-[#6B8E7D] mb-4">
          Assign Plan to {patient?.name}
        </h2>

        {loading ? (
          <p className="text-gray-500 text-sm">Loading templates...</p>
        ) : templates.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No templates yet — create one first.
          </p>
        ) : (
          <div className="space-y-2">
            {templates.map((t) => (
              <div
                key={t.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedTemplate(t)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedTemplate(t)}
                className={`p-3 border rounded-lg transition-all duration-200 ${
                  selectedTemplate?.id === t.id
                    ? "border-[#6B8E7D] bg-[#E8F0EB]"
                    : "border-gray-200 hover:border-[#6B8E7D] hover:bg-gray-50"
                }`}
              >
                <span className="text-[#6B8E7D] font-medium">{t.name}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="text-sm text-gray-500 underline hover:text-gray-700"
          >
            Cancel
          </button>

          {/* ✅ If you want your OMA button instead of plain button */}
          <OMAButton
            onClick={handleAssign}
            disabled={!selectedTemplate || assigning}
            type="button"
          >
            {assigning ? "Assigning…" : "Assign"}
          </OMAButton>
        </div>
      </div>
    </div>
  );
}
