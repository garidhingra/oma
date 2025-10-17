"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function NewTemplatePage() {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCreateTemplate(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be logged in to create a template.");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("diet_templates").insert([
      {
        name,
        description,
        clinician_id: user.id,
        created_at: new Date().toISOString(),
      },
    ]);

    setLoading(false);

    if (insertError) {
      console.error(insertError);
      setError("Failed to create template. Try again.");
      return;
    }

    alert("Template created successfully 🌿");
    router.push("/practitioner/dashboard/templates");
  }

  return (
    <main className="min-h-screen bg-[var(--oma-cream)] flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold text-[var(--oma-sage)] mb-4">
          Create New Template
        </h1>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <form onSubmit={handleCreateTemplate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Template Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Eg. 7-Day Weight Loss Plan"
              required
              className="w-full border rounded-lg p-2 bg-[#FAFAFA] focus:outline-[var(--oma-sage)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe this plan"
              rows="3"
              className="w-full border rounded-lg p-2 bg-[#FAFAFA] focus:outline-[var(--oma-sage)]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--oma-sage)] text-white py-2 rounded-lg font-medium hover:bg-[#5a7c6c] transition"
          >
            {loading ? "Creating..." : "Create Template"}
          </button>
        </form>
      </div>
    </main>
  );
}
