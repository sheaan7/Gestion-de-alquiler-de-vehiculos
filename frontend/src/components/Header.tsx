"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/vehiculos", label: "Vehículos" },
  { href: "/clientes", label: "Clientes" },
  { href: "/admin", label: "Administración" },
  { href: "/operaciones", label: "Operaciones" },
  { href: "/contratos", label: "Contratos" },
  { href: "/reservas", label: "Reservas" },
  { href: "/devoluciones", label: "Devoluciones" },
  { href: "/mantenimiento", label: "Mantenimiento" },
  { href: "/reportes", label: "Reportes" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-gray-900 text-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/" className="flex items-center gap-3 font-head font-semibold text-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={36} height={36} />
          Alquiler de Vehículos
        </Link>
        <nav aria-label="Secciones" className="flex items-center gap-0.5 overflow-x-auto max-w-full">
          {LINKS.map(({ href, label }) => {
            const activo = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={activo ? "page" : undefined}
                className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  activo ? "bg-white text-gray-900" : "text-gray-200 hover:bg-gray-700"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
