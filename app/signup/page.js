"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabaseClient.js"; // ✅ fixed full relative path
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/app`, // redirect after verification
        },
      });

      console.log("Signup response:", data, error);

      if (error) {
        setError(error.message);
      } else if (data?.user) {
        setMessage(
          "✅ Signup successful! Please check your email to confirm your account."
        );
      } else {
        setMessage(
          "⚠️ Signup request sent — please check your inbox or spam folder for the confirmation link."
        );
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setError("Something went wrong during signup.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F5F0]">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-[#6B8E7D] mb-4 text-center">
          Create Account
        </h1>

        <form onSubmit={handleSignup}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="w-full p-2 border border-gray-300 rounded-md mb-3"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="w-full p-2 border border-gray-300 rounded-md mb-4"
          />
          <button
            type="submit"
            className="w-full bg-[#6B8E7D] text-white py-2 rounded-md hover:bg-[#5c7c6e]"
          >
            Sign Up
          </button>
        </form>

        {message && <p className="text-green-600 text-center mt-3">{message}</p>}
        {error && <p className="text-red-600 text-center mt-3">{error}</p>}
      </div>
    </div>
  );
}
