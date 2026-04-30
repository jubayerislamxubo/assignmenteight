"use client";
import { useState } from "react";
import Link from "next/link";

const allBooks = [
  { id: 1, title: "The Great Adventure", author: "John Smith", category: "Story", available_quantity: 5, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 2, title: "Python Programming", author: "Jane Doe", category: "Tech", available_quantity: 3, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 3, title: "The Universe Explained", author: "Carl Sagan", category: "Science", available_quantity: 7, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 4, title: "Mystery of the Night", author: "Agatha Brown", category: "Story", available_quantity: 2, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 5, title: "JavaScript Mastery", author: "Kyle Simpson", category: "Tech", available_quantity: 4, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 6, title: "Biology Basics", author: "Neil Tyson", category: "Science", available_quantity: 6, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 7, title: "The Lost Kingdom", author: "Sarah Jones", category: "Story", available_quantity: 8, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 8, title: "React Development", author: "Dan Abramov", category: "Tech", available_quantity: 5, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 9, title: "Physics for Everyone", author: "Stephen Hawking", category: "Science", available_quantity: 3, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 10, title: "Dragon Tales", author: "George Martin", category: "Story", available_quantity: 9, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 11, title: "Database Design", author: "C.J. Date", category: "Tech", available_quantity: 2, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 12, title: "Chemistry Lab", author: "Marie Curie", category: "Science", available_quantity: 4, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
];

export default function BooksPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = allBooks.filter((book) => {
    const matchSearch = book.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === "All" || book.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">All Books</h1>
      <input
        type="text"
        placeholder="Search books by title..."
        className="input input-bordered w-full mb-8"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-48 shrink-0">
          <h2 className="font-bold text-lg mb-3">Categories</h2>
          {["All", "Story", "Tech", "Science"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm w-full mb-2 ${selectedCategory === cat ? "btn-primary" : "btn-outline"}`}
            >
              {cat}
            </button>
          ))}
        </div>
        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
          {filtered.map((book) => (
            <div key={book.id} className="card bg-base-100 shadow-xl">
              <figure>
                <img src={book.image_url} alt={book.title} className="h-48 w-full object-cover" />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-sm">{book.title}</h2>
                <p className="text-xs text-gray-500">{book.author}</p>
                <span className="badge badge-secondary">{book.category}</span>
                <div className="card-actions justify-end">
                  <Link href={`/books/${book.id}`} className="btn btn-primary btn-sm">
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}