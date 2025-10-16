"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient"; // ✅ correct path
import OMAButton from "./OMAButton";

export default function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient"); // default role
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleAuth(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Try sign-in first
    const { data: signInData, error: signInError } =
      await supabase.auth.signInWithPassword({ email, password });

    let userId;

    if (signInError) {
      // If login fails → try signup
      const { data: signUpData, error: signUpError } =
        await supabase.auth.signUp({ email, password });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      userId = signUpData.user.id;

      // Insert into profiles (role)
      await supabase.from("profiles").insert([{ id: userId, role }]);
    } else {
      userId = signInData.user.id;
    }

    // Get role from profiles
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single();

    setLoading(false);

    // ✅ Redirect to real routes in your app
    if (profile?.role === "clinician") {
      window.location.href = "/practitioner";
    } else {
      window.location.href = "/member";
    }
  }

  return (
    <form
      onSubmit={handleAuth}
      className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm space-y-4"
    >
      <h2 className="text-2xl font-bold text-gray-800">Log in</h2>

      {error && <p className="text-red-500">{error}</p>}

      <input
        type="email"
        placeholder="Email"
        className="w-full border rounded px-3 py-2"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border rounded px-3 py-2"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <select
        className="w-full border rounded px-3 py-2"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="patient">Patient</option>
        <option value="clinician">Clinician</option>
      </select>

      <OMAButton type="submit" disabled={loading}>
        {loading ? "Loading..." : "Log in"}
      </OMAButton>
    </form>
  );
}
