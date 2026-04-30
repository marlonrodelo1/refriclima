"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDownIcon, SearchIcon, MenuIcon } from "@/components/icons";

type ChildLink = { label: string; href: string };

type NavLink = {
  label: string;
  href: string;
  children?: ChildLink[];
};

const links: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/#nosotros" },
  {
    label: "Servicios",
    href: "/#servicios",
    children: [
      { label: "Refrigeración", href: "/refrigeracion" },
      { label: "Climatización", href: "/climatizacion" },
      { label: "Electrodomésticos", href: "/electrodomesticos" },
    ],
  },
  { label: "Contacto", href: "/#contactar" },
  {
    label: "Legal",
    href: "#",
    children: [
      { label: "Política de Privacidad", href: "/politica-de-privacidad" },
      { label: "Política de cookies (UE)", href: "/politica-de-cookies-ue" },
      { label: "Aviso Legal", href: "/aviso-legal" },
    ],
  },
  { label: "Mapa del Sitio", href: "/mapa-del-sitio" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[rgba(1,0,35,0.85)]" : "bg-nav-overlay"
      }`}
      style={{ backgroundColor: scrolled ? "rgba(1,0,35,0.9)" : "rgba(1,0,35,0.62)" }}
    >
      <div className="mx-auto flex h-10 max-w-[1180px] items-center justify-between px-4 text-[13px] text-white">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo-2026.png"
            alt="Electrorefriclima"
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <div key={l.label} className="group relative">
              <Link
                href={l.href}
                className="flex items-center gap-1 text-[13px] font-medium tracking-wide hover:text-[#88d4ef] transition-colors"
              >
                {l.label}
                {l.children ? (
                  <ChevronDownIcon className="h-3.5 w-3.5" />
                ) : null}
              </Link>
              {l.children ? (
                <div className="pointer-events-none absolute left-0 top-full mt-2 w-52 translate-y-1 rounded-md border border-white/10 bg-[#0a0a3a] p-2 opacity-0 shadow-xl transition-all group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                  {l.children.map((c) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      className="block rounded px-3 py-2 text-xs text-white/80 hover:bg-white/10 hover:text-white"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <button
            aria-label="Buscar"
            className="grid h-7 w-7 place-items-center rounded-full border border-white/25 hover:bg-white/10"
          >
            <SearchIcon className="h-3.5 w-3.5" />
          </button>
        </nav>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </div>

      {open ? (
        <div className="md:hidden border-t border-white/10 bg-[rgba(1,0,35,0.95)] px-4 py-3 text-white">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="block py-2 text-sm hover:text-[#88d4ef]"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
