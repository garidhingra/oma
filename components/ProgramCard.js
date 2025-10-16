"use client";
import React from "react";
import Link from "next/link";
import { Leaf } from "lucide-react"; // fallback icon if none passed

export default function ProgramCard({ title, desc, icon: IconProp, href }) {
  // Use passed icon if provided, else fallback to Leaf
  const Icon = IconProp || Leaf;

  // Card layout (used whether linked or not)
  const content = (
    <div className="oma-card p-5 flex flex-col gap-2 cursor-pointer hover:shadow-md transition duration-200">
      <div className="flex items-center gap-2">
        <Icon className="text-[var(--oma-sage)]" size={20} />
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );

  // If href is passed, wrap the card in Next.js Link
  return href ? (
    <Link href={href} className="block no-underline">
      {content}
    </Link>
  ) : (
    content
  );
}
