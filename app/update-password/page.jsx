"use client";
import { useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function UpdatePasswordPage() {
  const supabase = createClientComponentClient();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const { error } = await supabase.auth.updateUser({ password });

    if (error) setError(error.message);
    else setMessage("✅ Password updated successfully! You can log in now.");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F5F5F0]">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-[#6B8E7D] mb-4 text-center">
          Reset Password
        </h1>
        <form onSubmit={handleUpdate}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter new password"
            required
            className="w-full p-2 border border-gray-300 rounded-md mb-3"
          />
          <button
            type="submit"
            className="w-full bg-[#6B8E7D] text-white py-2 rounded-md hover:bg-[#5c7c6e]"
          >
            Update Password
          </button>
        </form>

        {message && <p className="text-green-600 text-center mt-3">{message}</p>}
        {error && <p className="text-red-600 text-center mt-3">{error}</p>}
      </div>
    </div>
  );
}
