'use client';
import { usePathname } from 'next/navigation';

export default function Breadcrumb() {
  const pathname = usePathname(); // e.g. /practitioner/dashboard/programs/new
  const segments = pathname.split('/').filter(Boolean);
  const trail = [];
  let href = '';
  segments.forEach((seg) => {
    href += `/${seg}`;
    trail.push({ name: seg, href });
  });

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
      {trail.map((t, i) => (
        <span key={t.href}>
          {i > 0 && <span className="mx-1">/</span>}
          <a href={t.href} className="hover:underline capitalize">{t.name}</a>
        </span>
      ))}
    </nav>
  );
}
