"use client";

import { useState } from "react";
import Link from "next/link";

const menuItems = [
  "Business",
  "Politics",
  "Fashion",
  "Tech",
  "Science",
  "Blog",
];

export default function MenuButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* MENU BUTTON */}
      <button
        className="menuButton"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <span />
        <span />
        <span />
      </button>

      {/* OVERLAY */}
      {open && (
        <div
          className="menuOverlay"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDE MENU */}
      <aside className={`sideMenu ${open ? "open" : ""}`}>
        <div className="sideMenuHeader">
          <Link href="/" className="sideLogo">
            <span>P</span>RESSIO
          </Link>

          <button
            className="closeMenu"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <div className="sideMenuLine" />

        <nav className="sideNav">
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>

          {menuItems.map((item) => (
            <Link
              key={item}
              href={`/category/${item
                .toLowerCase()
                .replaceAll(" ", "-")}`}
              onClick={() => setOpen(false)}
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="sideMenuBottom">
          <p>Follow Pressio</p>

          <div className="sideSocials">
            <a href="#">f</a>
            <a href="#">𝕏</a>
            <a href="#">Me</a>
            <a href="#">▶</a>
          </div>
        </div>
      </aside>
    </>
  );
}