"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
// ✅ FIXED: correct path to reach the lib folder (4 levels up)
import { supabase } from "../../../../lib/supabaseClient";
import Link from "next/link";
import LogoutButton from "../../../../components/LogoutButton";

export default function PatientDetail() {
  const { id } = useParams(); // patient.id
  const [patient, setPatient] = useState(null);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    async function fetchPatient() {
      // get patient info
      const { data: patientData } = await supabase
        .from("patients")
        .select("*")
        .eq("id", id)
        .single();
      setPatient(patientData);

      // get logs
      const { data: logData } = await supabase
        .from("logs")
        .select("*")
        .eq("patient_id", id)
        .order("created_at", { ascending: false });
      setLogs(logData || []);
    }
    if (id) fetchPatient();
  }, [id]);

  if (!patient) return <p>Loading patient...</p>;

  return (
    <div className="p-6">
      {/* Header with back + logout */}
      <div className="flex justify-between items-center mb-4">
        <Link href="/dashboard" className="text-blue-600 underline">
          ← Back
        </Link>
        <LogoutButton />
      </div>

      <h1 className="text-xl font-bold mt-2">{patient.name}</h1>
      <p>
        {patient.age} yrs • {patient.gender}
      </p>
      <p>Plan: {patient.care_plan}</p>
      <p>Tier: {patient.tier}</p>

      <h2 className="text-lg font-semibold mt-4">Logs</h2>
      <ul className="list-disc pl-5">
        {logs.map((log) => (
          <li key={log.id}>
            {log.value_kg || log.weight_kg} kg —{" "}
            {new Date(log.created_at).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
