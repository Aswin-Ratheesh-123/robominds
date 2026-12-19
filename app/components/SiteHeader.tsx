"use client";

import Link from "next/link";
import { useState } from "react";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="top">
        <div className="wrap">
          <span>ENGINEERING • INNOVATION • TECHNOLOGY</span>
          <Link href="/contact">Business &amp; academic enquiries ↗</Link>
        </div>
      </div>

      <header>
        <nav className="wrap">
          <Link className="brand" href="/" aria-label="Robominds home">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M8 5h19l8 8v14l-8 8H8l-3-3V8z" fill="#0879df" />
              <path
                d="M13 11h11l6 6-6 6h-5l9 8h-8l-8-8V11zm6 6v3h5l2-2-2-1z"
                fill="white"
              />
            </svg>
            <span>
              robo<em>minds</em>
            </span>
          </Link>

          <button
            className="menu"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="navlinks"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            Menu ☰
          </button>

          <div className={`links${menuOpen ? " open" : ""}`} id="navlinks">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/technologies" onClick={() => setMenuOpen(false)}>
              Technologies
            </Link>
            <Link href="/solutions" onClick={() => setMenuOpen(false)}>
              Solutions
            </Link>
            <Link href="/internships" onClick={() => setMenuOpen(false)}>
              Internships
            </Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>
              About Us
            </Link>
            <Link className="btn" href="/contact" onClick={() => setMenuOpen(false)}>
              Contact Us ↗
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}
