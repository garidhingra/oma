"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function NewProgramPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCreateProgram(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    // ✅ Step 1: Get the current user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      console.error("❌ Error fetching user:", userError.message);
      setError("Unable to verify session.");
      setLoading(false);
      return;
    }

    if (!user) {
      setError("You must be logged in to create a program.");
      setLoading(false);
      return;
    }

    console.log("👤 Logged-in user ID →", user.id);

    // ✅ Step 2: Try inserting a new record
    const { data, error: insertError } = await supabase
      .from("programs")
      .insert([
        {
          title,
          category,
          description,
          practitioner_id: user.id,
          created_at: new Date().toISOString(),
        },
      ])
      .select(); // 🪶 return inserted row for verification

    setLoading(false);

    // ✅ Step 3: Handle insert result
    if (insertError) {
      console.error("❌ Insert error:", insertError);
      setError(insertError.message || "Failed to create program.");
      return;
    }

    console.log("✅ Insert successful:", data);
    alert("🌿 Program created successfully!");
    router.push("/practitioner/dashboard/programs");
  }

  return (
    <main className="min-h-screen bg-[var(--oma-cream)] flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold text-[var(--oma-sage)] mb-4">
          Create New Program
        </h1>

        {error && (
          <p className="text-red-500 text-sm mb-2 text-center">{error}</p>
        )}

        <form onSubmit={handleCreateProgram} className="space-y-4">
          {/* Program Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Eg. 12-Week Wellness Reset"
              required
              className="w-full border rounded-lg p-2 bg-[#FAFAFA] focus:outline-[var(--oma-sage)]"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Eg. Weight Management, PCOS, Diabetes"
              className="w-full border rounded-lg p-2 bg-[#FAFAFA] focus:outline-[var(--oma-sage)]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of the program"
              rows="3"
              className="w-full border rounded-lg p-2 bg-[#FAFAFA] focus:outline-[var(--oma-sage)]"
            />
          </div>

          {/* Submit */}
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
