"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function NewProgramPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCreateProgram(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setError("You must be logged in to create a program.");
      setLoading(false);
      return;
    }

    // Insert a new program entry
    const { error: insertError } = await supabase.from("programs").insert([
      {
        name,
        goal,
        clinician_id: user.id,
        created_at: new Date().toISOString(),
      },
    ]);

    setLoading(false);

    if (insertError) {
      console.error(insertError);
      setError("Failed to create program. Try again.");
      return;
    }

    alert("Program created successfully 🌿");
    router.push("/practitioner/dashboard/programs");
  }

  return (
    <main className="min-h-screen bg-[var(--oma-cream)] flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold text-[var(--oma-sage)] mb-4">
          Create New Program
        </h1>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <form onSubmit={handleCreateProgram} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Program Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Eg. 14-Day Detox Program"
              required
              className="w-full border rounded-lg p-2 bg-[#FAFAFA] focus:outline-[var(--oma-sage)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Goal / Focus
            </label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Eg. Weight loss, gut healing, etc."
              required
              className="w-full border rounded-lg p-2 bg-[#FAFAFA] focus:outline-[var(--oma-sage)]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--oma-sage)] text-white py-2 rounded-lg font-medium hover:bg-[#5a7c6c] transition"
          >
            {loading ? "Creating..." : "Create Program"}
          </button>
        </form>
      </div>
    </main>
  );
}
