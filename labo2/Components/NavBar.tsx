"use client"

import { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

interface NavLinkProps {
    href: Route;
    label: string;
}

const ActiveNavLink = ({href, label} : NavLinkProps) => {
    const pathName = usePathname();
    return (
        <Link href={href} style={{backgroundColor: "pink"}}>{label}</Link>
    )
}

const NavLink = ({href, label} : NavLinkProps) => {
    return (
        <Suspense>
            <ActiveNavLink href={href} label={label}/>
        </Suspense>
    )
}

const NavBar = () => {
    return (
        <nav>
            <NavLink href="/" label="Home"></NavLink>
            <NavLink href="/jokes" label="Jokes"></NavLink>
            <NavLink href="/users" label="Users"/>
            <NavLink href="/labo17Search" label="labo17 Home"></NavLink>
            <NavLink href="/labo17Search/search" label="labo 17 search"></NavLink>
            <NavLink href="/labo17Search/sort" label="labo 17 sort"></NavLink>
        </nav>
    )
};

export default NavBar;