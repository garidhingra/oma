"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export default function AuthGuard({
  children,
  allowedRoles = ["clinician", "nutritionist", "coach"], // practitioner roles
}) {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function checkAuth() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      console.log("🔍 Supabase session:", session);

      if (!session) {
        router.replace(`/login?from=${encodeURIComponent(pathname)}`);
        return;
      }

      const role = session.user?.user_metadata?.role || "member";
      console.log("🪶 User role:", role);

      const wantsPractitioner = pathname.startsWith("/practitioner");
      const wantsMember = pathname.startsWith("/member");

      // 👇 Make sure we only redirect if necessary
      if (wantsPractitioner && !allowedRoles.includes(role)) {
        router.replace("/member/my-plan");
      } else if (wantsMember && allowedRoles.includes(role)) {
        router.replace("/practitioner/dashboard");
      } else {
        if (!cancelled) setChecking(false); // ✅ stop showing "Verifying session…"
      }
    }

    checkAuth();
    return () => {
      cancelled = true;
    };
  }, [pathname, router, supabase, allowedRoles]);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-600">
        <p>Verifying session…</p>
      </div>
    );
  }

  return <>{children}</>;
}

