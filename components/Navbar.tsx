"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-emerald-700 shadow-lg">
      <div className="navbar px-6 max-w-7xl mx-auto">
        <div className="navbar-start">
          <Link href="/" className="text-2xl font-extrabold text-white tracking-wide">
            🏛️ LibroVault
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">
            <li><Link href="/" className="text-white hover:bg-emerald-600 rounded-lg">Home</Link></li>
            <li><Link href="/books" className="text-white hover:bg-emerald-600 rounded-lg">All Books</Link></li>
            <li><Link href="/profile" className="text-white hover:bg-emerald-600 rounded-lg">My Profile</Link></li>
          </ul>
        </div>
        <div className="navbar-end gap-2">
          <Link href="/login" className="btn bg-white text-emerald-700 hover:bg-emerald-100 btn-sm font-bold border-none hidden lg:flex">
            Login
          </Link>
          {/* Mobile menu button */}
          <button
            className="btn btn-ghost text-white lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="lg:hidden bg-emerald-800 px-6 pb-4">
          <ul className="flex flex-col gap-2">
            <li><Link href="/" className="text-white py-2 block hover:text-emerald-200" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><Link href="/books" className="text-white py-2 block hover:text-emerald-200" onClick={() => setMenuOpen(false)}>All Books</Link></li>
            <li><Link href="/profile" className="text-white py-2 block hover:text-emerald-200" onClick={() => setMenuOpen(false)}>My Profile</Link></li>
            <li><Link href="/login" className="btn bg-white text-emerald-700 btn-sm mt-2 w-fit" onClick={() => setMenuOpen(false)}>Login</Link></li>
          </ul>
        </div>
      )}
    </div>
  );
}