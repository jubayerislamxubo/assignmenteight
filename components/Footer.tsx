"use client";

export default function Footer() {
  return (
    <footer className="footer footer-center p-10 bg-base-200 text-base-content mt-10">
      <div>
        <p className="font-bold text-xl">📚 BookLibrary</p>
        <p>Online Book Borrowing Platform</p>
      </div>
      <div className="flex gap-4">
        <a href="#" className="link link-hover">Facebook</a>
        <a href="#" className="link link-hover">Twitter</a>
        <a href="#" className="link link-hover">Instagram</a>
      </div>
      <div>
        <p>Contact Us: booklibrary@email.com</p>
        <p>Copyright © 2024 - All rights reserved</p>
      </div>
    </footer>
  );
}