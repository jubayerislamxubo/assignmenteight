"use client";

export default function Footer() {
  return (
    <footer className="bg-emerald-800 text-white mt-10">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-extrabold mb-3">🏛️ LibroVault</h3>
            <p className="text-emerald-200 text-sm">
              Your digital library for borrowing books anytime, anywhere.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Quick Links</h4>
            <ul className="space-y-2 text-emerald-200 text-sm">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/books" className="hover:text-white">All Books</a></li>
              <li><a href="/login" className="hover:text-white">Login</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-3">Contact Us</h4>
            <p className="text-emerald-200 text-sm">📧 librovault@gmail.com</p>
            <div className="flex gap-4 mt-3">
              <a href="#" className="text-emerald-200 hover:text-white text-sm">Facebook</a>
              <a href="#" className="text-emerald-200 hover:text-white text-sm">Twitter</a>
              <a href="#" className="text-emerald-200 hover:text-white text-sm">Instagram</a>
            </div>
          </div>
        </div>
        <div className="border-t border-emerald-600 mt-8 pt-4 text-center text-emerald-300 text-sm">
          Copyright © 2025 LibroVault - All rights reserved
        </div>
      </div>
    </footer>
  );
}