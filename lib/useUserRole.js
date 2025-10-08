"use client";
import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient"; // ✅ relative import (same folder)

export function useUserRole() {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRole() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (!error && data) setRole(data.role);
      setLoading(false);
    }

    fetchRole();
  }, []);

  return { role, loading };
}
