"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider"; // ✅ relative path

export default function AuthGuard({ children }) {
  const router = useRouter();
  const { session } = useAuth();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (session === undefined) return;
    if (!session) router.replace("/login");
    else setChecking(false);
  }, [session, router]);

  if (checking)
    return (
      <div className="flex min-h-screen items-center justify-center text-gray-600">
        <p>Verifying session…</p>
      </div>
    );

  return <>{children}</>;
}
