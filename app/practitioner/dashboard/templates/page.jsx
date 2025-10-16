"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { PlusCircle, Eye } from "lucide-react";

export default function TemplatesPage() {
  const supabase = createClientComponentClient();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTemplates = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("diet_templates")
        .select("id, name, created_at")
        .eq("clinician_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching templates:", error);
      } else {
        setTemplates(data || []);
      }
      setLoading(false);
    };

    fetchTemplates();
  }, [supabase]);

  return (
    <main className="p-6 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#6B8E7D]">
            My Templates
          </h1>
          <p className="text-gray-500 text-sm">
            Manage reusable plans for your members.
          </p>
        </div>

        <Link
          href="/practitioner/dashboard/templates/new"
          className="flex items-center gap-2 text-sm text-[#6B8E7D] hover:underline"
        >
          <PlusCircle size={16} /> Create Template
        </Link>
      </header>

      {/* Templates List */}
      {loading ? (
        <p className="text-gray-500">Loading templates...</p>
      ) : templates.length === 0 ? (
        <p className="text-gray-500">
          No templates found — create your first one!
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <div
              key={template.id}
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div>
                <h2 className="font-medium text-[#6B8E7D]">{template.name}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Created on{" "}
                  {new Date(template.created_at).toLocaleDateString()}
                </p>
              </div>

              <Link
                href={`/practitioner/dashboard/templates/${template.id}`}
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
