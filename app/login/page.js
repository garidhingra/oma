"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function LoginPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Auto-redirect if already logged in
  useEffect(() => {
    async function checkSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .maybeSingle();

        const role =
          profile?.role || session.user.user_metadata?.role || "client";

        if (role === "clinician" || role === "coach" || role === "nutritionist") {
          router.replace("/practitioner/dashboard");
        } else {
          router.replace("/member/my-plan");
        }
      }
    }
    checkSession();
  }, [supabase, router]);

  // ✅ Handles login submission
  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      console.error("❌ Login error:", error);
      setError("Invalid email or password");
      return;
    }

    const user = data.user;
    if (!user) {
      setError("Login failed — no user returned");
      return;
    }

    // ✅ Fetch role safely from 'profiles' or metadata
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    const role = profile?.role || user.user_metadata?.role || "client";
    console.log("🪶 Role resolved →", role);

    // ✅ Redirect based on resolved role
    if (role === "clinician" || role === "coach" || role === "nutritionist") {
      router.push("/practitioner/dashboard");
    } else {
      router.push("/member/my-plan");
    }
  }

  // ✅ UI
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E8F0EB] to-[#F5F5F0]">
      <div className="bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl p-8 w-[360px]">
        <h1 className="text-2xl font-semibold text-center text-[#6B8E7D] mb-6">
          One Meal Apart
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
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
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg p-2 focus:outline-[#6B8E7D] bg-[#FAFAFA]"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6B8E7D] text-white py-2 rounded-lg hover:bg-[#5a7c6c] transition"
          >
            {loading ? "Logging in…" : "Log In"}
          </button>

          {error && (
            <p className="text-red-500 text-sm text-center mt-2">{error}</p>
          )}
        </form>
      </div>
    </div>
  );
}
