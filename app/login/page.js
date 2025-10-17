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
          .single();

        if (profile?.role === "clinician") {
          router.replace("/practitioner/dashboard");
        } else {
          router.replace("/member/my-plan");
        }
      }
    }
    checkSession();
  }, [supabase, router]);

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
      setError(error.message);
      return;
    }

    if (data.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (profile?.role === "clinician") {
        router.push("/practitioner/dashboard");
      } else {
        router.push("/member/my-plan");
      }
    }
  }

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
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
}
