"use client";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LogoutButton() {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const [role, setRole] = useState(null);

  // 🧩 Detect current user’s role (so redirect logic is smart)
  useEffect(() => {
    async function fetchRole() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single();

        setRole(profile?.role || null);
      }
    }
    fetchRole();
  }, [supabase]);

  async function handleLogout() {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (!confirmLogout) return;

    await supabase.auth.signOut();

    // 🎯 Redirect smartly based on role
    if (role === "clinician" || role === "coach") {
      router.replace("/login"); // practitioners go back to login
    } else if (role === "admin") {
      router.replace("/admin/login"); // future admin route
    } else {
      router.replace("/login"); // default for members
    }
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
        mt-0
        shadow-sm
        active:scale-[0.98]
      "
    >
      Logout
    </button>
  );
}
