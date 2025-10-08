"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function TestDB() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .limit(1);
        if (error) setStatus("❌ Error: " + error.message);
        else setStatus("✅ Connected to Supabase, got " + data.length + " row(s)");
      } catch (err) {
        setStatus("❌ JS Error: " + err.message);
      }
    })();
  }, []);

  return <div className="p-6 text-lg">{status}</div>;
}
