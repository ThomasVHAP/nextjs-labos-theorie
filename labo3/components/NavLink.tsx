"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

interface NavLinkProps {
  href: string;
  label: string;
}

const linkClass = "px-3 py-2 rounded-md text-sm font-medium";

const ActiveNavLink = ({ href, label }: NavLinkProps) => {
  const pathname = usePathname();
  return (
    <Link href={href} className={`${linkClass} ${pathname === href ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-200 hover:text-black"}`}>
      {label}
    </Link>
  )
}

const NavLink = ({ href, label }: NavLinkProps) => {
  return (
    <Suspense fallback={<Link href={href} className={`${linkClass} text-gray-700`}>{label}</Link>}>
      <ActiveNavLink href={href} label={label} />
    </Suspense>
  )
}

const NavBar = () => {
  return (
    <nav>
      <NavLink href="/" label="Home" />
      <NavLink href="/about" label="About" />
      <NavLink href="/twitter" label="Twitter yay"></NavLink>
    </nav>
  );
};

export default NavBar;