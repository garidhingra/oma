"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function SignupPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("nutritionist"); // default role
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignup(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role, // 👈 this metadata fires your Supabase trigger
        },
      },
    });

    setLoading(false);

    if (error) {
      console.error(error);
      setError("Signup failed. Please try again.");
    } else {
      alert(`✅ Account created as ${role}. Check your email for verification.`);
      router.push("/login");
    }
  }

  return (
    <main className="min-h-screen bg-[var(--oma-cream)] flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold text-[var(--oma-sage)] mb-6">
          Join One Meal Apart 🌿
        </h1>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Garima Dhingra"
              className="w-full border rounded-lg p-2 focus:outline-[var(--oma-sage)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full border rounded-lg p-2 focus:outline-[var(--oma-sage)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full border rounded-lg p-2 focus:outline-[var(--oma-sage)]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border rounded-lg p-2 focus:outline-[var(--oma-sage)]"
            >
              <option value="nutritionist">Nutritionist</option>
              <option value="clinician">Clinician</option>
              <option value="coach">Coach</option>
              <option value="member">Member</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--oma-sage)] text-white py-2 rounded-lg font-medium hover:bg-[#5a7c6c] transition"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-[var(--oma-sage)] hover:underline">
            Log in
          </a>
        </p>
      </div>
    </main>
  );
}
