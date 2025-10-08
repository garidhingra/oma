"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function ClientPortal({ children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  // Mounts children into <body> after hydration, so all events work
  return createPortal(children, document.body);
}
