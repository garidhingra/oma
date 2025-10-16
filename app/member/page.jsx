"use client";
import TipOfTheDay from "../../components/TipOfTheDay";
import ProgramCard from "../../components/ProgramCard";
import Disclaimer from "../../components/Disclaimer";
import { Heart, Leaf, Smile } from "lucide-react";

export default function MemberDashboard() {
  const programs = [
    { title: "My Plan",       desc: "View your personalized nutrition plan", icon: Leaf,  href: "/member/my-plan" },
    { title: "Progress",      desc: "Track daily & weekly improvements",     icon: Heart, href: "/member/progress" },
    { title: "Wellness Logs", desc: "Reflect on energy, sleep & mood",       icon: Smile, href: "/member/logs" },
  ];

  return (
    <main className="p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-gray-800">Member Dashboard</h1>
        <p className="text-gray-500">Welcome 🌱 — stay consistent, one meal at a time.</p>
      </header>

      <TipOfTheDay />

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {programs.map((p) => <ProgramCard key={p.title} {...p} />)}
      </section>

      <Disclaimer />
    </main>
  );
}
