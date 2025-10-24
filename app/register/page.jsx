"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function RegisterPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member"); // default
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    // ✨ Sign up new user with Supabase
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: fullName,
          role,
        },
      },
    });

    setLoading(false);

    if (error) {
      console.error("Signup error:", error);
      setError(error.message);
      return;
    }

    if (data.user) {
      // 👇 Redirect based on role (auto-confirmed for test users)
      if (role === "clinician" || role === "coach") {
        router.push("/practitioner/dashboard");
      } else {
        router.push("/member/my-plan");
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E8F0EB] to-[#F5F5F0]">
      <div className="bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl p-8 w-[380px]">
        <h1 className="text-2xl font-semibold text-center text-[#6B8E7D] mb-6">
          One Meal Apart 🌿
        </h1>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-[#6B8E7D] bg-[#FAFAFA]"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-[#6B8E7D] bg-[#FAFAFA]"
            required
          />
          <input
            type="password"
            placeholder="Password (min 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-[#6B8E7D] bg-[#FAFAFA]"
            required
          />

          {/* 🌿 Role Selector */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-[#6B8E7D] bg-[#FAFAFA]"
          >
            <option value="member">Member</option>
            <option value="clinician">Clinician</option>
            <option value="coach">Coach</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6B8E7D] text-white py-2 rounded-lg hover:bg-[#5a7c6c] transition"
          >
            {loading ? "Creating account…" : "Sign Up"}
          </button>

          {error && (
            <p className="text-red-500 text-sm text-center mt-2">{error}</p>
          )}
        </form>

        <p className="text-sm text-center mt-4 text-gray-500">
          Already have an account?{" "}
          <a href="/login" className="text-[#6B8E7D] underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}
