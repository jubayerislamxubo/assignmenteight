"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="navbar bg-base-100 shadow-md px-4">
      <div className="navbar-start">
        <Link href="/" className="text-xl font-bold text-primary">
          📚 BookLibrary
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/books">All Books</Link></li>
          <li><Link href="/profile">My Profile</Link></li>
        </ul>
      </div>
      <div className="navbar-end">
        <Link href="/login" className="btn btn-primary btn-sm">
          Login
        </Link>
      </div>
    </div>
  );
}