"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar: React.FC = () => {
  const pathname = usePathname() || "/";
  const items = [
    { href: "/", label: "Overview" },
    { href: "/reports", label: "Reports" },
    { href: "/calls", label: "Calls" },
    { href: "/agents", label: "Agents" },
    { href: "/settings", label: "Settings" },
  ];

  return (
    <aside className="cc-sidebar">
      <nav>
        <ul>
          {items.map((it) => (
            <li
              key={it.href}
              className={
                pathname === it.href || pathname.startsWith(it.href + "/") ? "active" : ""
              }
            >
              <Link href={it.href}>{it.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
