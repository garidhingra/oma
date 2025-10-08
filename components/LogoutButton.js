"use client";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (!confirmLogout) return;

    await supabase.auth.signOut();
    router.replace("/login");
  }

  return (
    <button
      onClick={handleLogout}
      className="
        w-full 
        bg-red-500 
        text-white 
        font-medium 
        py-2 
        rounded-lg 
        hover:bg-red-600 
        transition 
        mt-4 
        shadow-sm 
        active:scale-[0.98]
      "
    >
      Logout
    </button>
  );
}
