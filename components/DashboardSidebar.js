"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "My Patients" },
  { href: "/dashboard/all", label: "All Patients" },
  { href: "/dashboard/add-patient", label: "Add Patient" },
  { href: "/dashboard/templates", label: "Templates" },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-full md:w-64 bg-white border-r border-gray-200">
      <div className="p-4 text-xl font-semibold text-[#6B8E7D]">
        OMA · Clinician
      </div>
      <nav className="px-2 pb-4 space-y-1">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`block px-3 py-2 rounded-md ${
                active
                  ? "bg-[#E7EFEA] text-[#285A49] font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
