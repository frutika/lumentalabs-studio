'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** The header's one call to action. A language may give the home page its own
    label (`homeLabel`); every other page keeps the shared one. */
export default function NavCta({ lang, href, label, homeLabel }) {
  const segments = (usePathname() || '/').split('/').filter(Boolean);
  const onHome = segments.length === 0 || (segments.length === 1 && segments[0] === lang);
  return <Link className="btn-light" href={href}>{onHome && homeLabel ? homeLabel : label}</Link>;
}
