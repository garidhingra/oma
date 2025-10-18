"use client";

import TipOfTheDay from "../../../components/TipOfTheDay";
import ProgramCard from "../../../components/ProgramCard";
import Disclaimer from "../../../components/Disclaimer";
import { BookOpen, Users, ClipboardList } from "lucide-react";

export default function PractitionerDashboard() {
  const programs = [
    {
      title: "My Members",
      desc: "Track member progress & notes",
      icon: Users,
      href: "/practitioner/dashboard/members",
    },
    {
      title: "My Programs",
      desc: "Manage wellness programs",
      icon: BookOpen,
      href: "/practitioner/dashboard/programs",
    },
    {
      title: "My Templates",
      desc: "Edit reusable templates",
      icon: ClipboardList,
      href: "/practitioner/dashboard/templates",
    },
  ];

  return (
    <main className="p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-gray-800">
          Practitioner Dashboard
        </h1>
        <p className="text-gray-500">
          Welcome back 🌿 — ready to guide your members today.
        </p>
      </header>

      <TipOfTheDay />

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {programs.map((p) => (
          <ProgramCard key={p.title} {...p} />
        ))}
      </section>

      <Disclaimer />
    </main>
  );
}
