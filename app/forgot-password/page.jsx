"use client";
import { useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function ForgotPasswordPage() {
  const supabase = createClientComponentClient();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });

    if (error) setError(error.message);
    else setMessage("✅ Password reset link sent! Please check your email.");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F5F0]">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-[#6B8E7D] mb-4 text-center">
          Forgot Password
        </h1>
        <form onSubmit={handleReset}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full p-2 border border-gray-300 rounded-md mb-3"
          />
          <button
            type="submit"
            className="w-full bg-[#6B8E7D] text-white py-2 rounded-md hover:bg-[#5c7c6e]"
          >
            Send Reset Link
          </button>
        </form>

        {message && <p className="text-green-600 text-center mt-3">{message}</p>}
        {error && <p className="text-red-600 text-center mt-3">{error}</p>}
      </div>
    </div>
  );
}
