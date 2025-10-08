"use client";
import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "../lib/supabaseClient";

export default function useAuthRedirect() {
  const router = useRouter();
  const pathname = usePathname();
  const hasRedirected = useRef(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("🔄 Auth state change:", event, session);

      // ✅ stop if we already redirected
      if (hasRedirected.current) {
        console.log("⏹️ Already redirected, skipping...");
        return;
      }

      // ✅ no session → go back to login
      if (!session?.user) {
        console.log("⚠️ No session, redirecting to /login");
        hasRedirected.current = true;
        if (pathname !== "/login" && pathname !== "/signup") {
          router.push("/login");
        }
        return;
      }

      const user = session.user;

      // ✅ fetch profile role
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      console.log("👤 Profile fetched:", profile, "Error:", profileError);

      if (profile?.role === "clinician" && pathname !== "/dashboard") {
        console.log("➡️ Clinician, going to /dashboard");
        hasRedirected.current = true;
        router.push("/dashboard");
        return;
      }

      if (profile?.role === "patient") {
        const { data: patient, error: patientError } = await supabase
          .from("patients")
          .select("profile_complete")
          .eq("user_id", user.id)
          .single();

        console.log("🧾 Patient fetched:", patient, "Error:", patientError);

        if (patient?.profile_complete && pathname !== "/app") {
          console.log("➡️ Patient complete, going to /app");
          hasRedirected.current = true;
          router.push("/app");
        } else if (!patient?.profile_complete && pathname !== "/app/profile") {
          console.log("➡️ Patient incomplete, going to /app/profile");
          hasRedirected.current = true;
          router.push("/app/profile");
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [router, pathname]);
}
