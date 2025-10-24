'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export default function ActiveLink({ href, children }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(href + '/');
  return (
    <Link
      href={href}
      className={clsx(
        'block rounded-xl px-3 py-2 transition',
        active ? 'bg-[var(--oma-cream)] text-black shadow-sm' : 'text-gray-700 hover:bg-gray-50'
      )}
    >
      {children}
    </Link>
  );
}
