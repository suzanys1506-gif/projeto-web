"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/equipe", label: "Equipe" }
  ];

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-[#08050a] via-[#12021b] to-[#0b0620] text-white shadow-2xl relative overflow-hidden border-r border-pink-700/10">
      {/* decorative glows */}
      <div className="absolute -right-16 top-8 w-40 h-40 bg-pink-500 rounded-full opacity-10 blur-3xl pointer-events-none"></div>
      <div className="absolute -left-20 bottom-12 w-36 h-36 bg-violet-600 rounded-full opacity-8 blur-2xl pointer-events-none"></div>
      {/* Logo / Header */}
      <div className="px-6 py-8 border-b border-pink-700/10">
        <h1 className="text-2xl font-bold text-pink-300">Acessibilidade nos Games Modernos</h1>
        <p className="text-pink-200 text-xs mt-1">Projeto Web</p>
      </div>

      {/* Navigation */}
      <nav className="px-4 py-8 space-y-2">
        <Link
          href="/"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
            pathname === "/"
              ? "bg-pink-500/10 text-pink-300 shadow-md scale-105"
              : "text-pink-100/90 hover:bg-pink-500/8 hover:text-pink-300"
          }`}
        >
          <span className="font-medium">Home</span>
          {pathname === "/" && (
            <div className="ml-auto w-2 h-2 bg-pink-300 rounded-full shadow-md"></div>
          )}
        </Link>
        {links.map((link) => {
          const isActive =
            pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? "bg-pink-500/10 text-pink-300 shadow-md scale-105"
                  : "text-pink-100/90 hover:bg-pink-500/8 hover:text-pink-300"
              }`}
            >
              <span className="font-medium">{link.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 bg-pink-300 rounded-full shadow-md"></div>
              )}
            </Link>
          );
        })}
      </nav>

  
      
    </aside>
  );
}
