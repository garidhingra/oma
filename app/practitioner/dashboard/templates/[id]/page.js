"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
// ✅ Correct path to root-level LogoutButton
import LogoutButton from "../../../../../components/LogoutButton";

export default function TemplateDetail() {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const { id } = useParams();
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTemplate() {
      const { data, error } = await supabase
        .from("diet_templates")
        .select("*")
        .eq("id", id)
        .single();
      if (error) console.error(error);
      setTemplate(data);
      setLoading(false);
    }
    if (id) fetchTemplate();
  }, [id, supabase]);

  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Loading template details...
      </div>
    );
  }

  if (!template) {
    return (
      <div className="p-6 text-red-500">
        Template not found.
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <button
          onClick={() => router.back()}
          className="text-[#6B8E7D] hover:underline"
        >
          ← Back
        </button>
        <LogoutButton />
      </div>

      <h1 className="text-2xl font-semibold text-[#6B8E7D]">
        {template.name}
      </h1>
      <p className="text-gray-600">
        Created on {new Date(template.created_at).toLocaleDateString()}
      </p>

      <div className="p-4 bg-white rounded-xl border shadow-sm">
        <h2 className="text-lg font-semibold mb-2">Template Details</h2>
        <pre className="text-sm text-gray-700 whitespace-pre-wrap">
          {JSON.stringify(template, null, 2)}
        </pre>
      </div>
    </div>
  );
}
