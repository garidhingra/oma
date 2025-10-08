"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import LogoutButton from "../../../../components/LogoutButton"; // ✅ correct path (4 levels up)

export default function TemplateDetail() {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const params = useParams();
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTemplate = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("diet_templates")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) console.error(error);
      else setTemplate(data);

      setLoading(false);
    };

    loadTemplate();
  }, [supabase, router, params.id]);

  if (loading)
    return <p className="p-6 text-gray-500">Loading template...</p>;

  const plan = template?.plan_json || {};

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-gray-800 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-[#6B8E7D]">
          {template?.name || "Template"}
        </h1>
        <LogoutButton />
      </div>

      {/* Plan Card Layout */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {Object.entries(plan).map(([meal, details]) => (
          <div
            key={meal}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold text-[#6B8E7D] mb-2">
              {meal}
            </h3>
            <p className="text-gray-700">{details}</p>
          </div>
        ))}
      </div>

      {/* Back Button */}
      <button
        onClick={() => router.push("/dashboard/templates")}
        className="mt-6 text-sm text-[#6B8E7D] underline hover:text-[#5a7c6c]"
      >
        ← Back to Templates
      </button>
    </div>
  );
}
