"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { PlusCircle } from "lucide-react";

export default function TemplatesPage() {
  const supabase = createClientComponentClient();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTemplates = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("diet_templates")
        .select("id, name, created_at")
        .eq("clinician_id", user.id)
        .order("created_at", { ascending: false });

      if (error) console.error(error);
      else setTemplates(data || []);

      setLoading(false);
    };
    loadTemplates();
  }, [supabase]);

  return (
    <main className="p-6 space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-[#6B8E7D]">My Templates</h1>
        <Link
          href="/practitioner/templates/new"
          className="text-sm flex items-center gap-2 text-[#6B8E7D] hover:underline"
        >
          <PlusCircle size={16} /> New Template
        </Link>
      </header>

      {loading ? (
        <p className="text-gray-500">Loading templates...</p>
      ) : templates.length === 0 ? (
        <p className="text-gray-500">No templates found. Create your first one!</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((t) => (
            <Link
              key={t.id}
              href={`/practitioner/templates/${t.id}`}
              className="p-4 bg-white rounded-xl shadow-sm border hover:shadow-md transition"
            >
              <h2 className="font-medium text-[#6B8E7D]">{t.name}</h2>
              <p className="text-sm text-gray-500 mt-1">
                Created on {new Date(t.created_at).toLocaleDateString()}
              </p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
