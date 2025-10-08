"use client";
import { useState, useEffect } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";  // ✅ correct import, stays here
<OMAButton type="submit">Submit Plan</OMAButton>


// ❌ No LogoutButton import here
// ❌ No AssignPlanModal reimport

export default function AssignPlanModal({ patient, onClose }) {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [assigning, setAssigning] = useState(false);

  // 🩺 Load clinician templates
  useEffect(() => {
    const loadTemplates = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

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

  // 🌿 Assign plan to patient
  const handleAssign = async () => {
    console.log("Assign button clicked ✅");
    if (!selectedTemplate || !patient) {
      console.warn("No template or patient selected");
      return;
    }

    setAssigning(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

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
      router.refresh(); // ✅ clean refresh, no RSC payload error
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
                onClick={() => {
                  console.log("Template clicked →", t.name);
                  setSelectedTemplate(t);
                }}
                onKeyDown={(e) => e.key === "Enter" && setSelectedTemplate(t)}
                className={`p-3 border rounded-lg transition-all duration-200 ${
                  selectedTemplate?.id === t.id
                    ? "border-[#6B8E7D] bg-[#E8F0EB]"
                    : "border-gray-200 hover:border-[#6B8E7D] hover:bg-gray-50"
                }`}
                style={{
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                <span className="text-[#6B8E7D] font-medium">{t.name}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => {
              console.log("Cancel clicked");
              onClose();
            }}
            className="text-sm text-gray-500 underline hover:text-gray-700"
          >
            Cancel
          </button>

          <button
            onClick={handleAssign}
            disabled={!selectedTemplate || assigning}
            className={`text-sm px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              !selectedTemplate
                ? "bg-gray-300 text-white cursor-not-allowed"
                : "bg-[#6B8E7D] text-white hover:bg-[#5a7c6c]"
            }`}
            style={{
              cursor: !selectedTemplate ? "not-allowed" : "pointer",
            }}
          >
            {assigning ? "Assigning…" : "Assign"}
          </button>
        </div>
      </div>
    </div>
  );
}
