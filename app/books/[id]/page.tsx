"use client";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

const allBooks = [
  { id: 1, title: "The Great Adventure", author: "John Smith", description: "An epic journey through uncharted territories filled with danger and excitement.", category: "Story", available_quantity: 5, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 2, title: "Python Programming", author: "Jane Doe", description: "A comprehensive guide to Python programming from basics to advanced topics.", category: "Tech", available_quantity: 3, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 3, title: "The Universe Explained", author: "Carl Sagan", description: "A fascinating exploration of the cosmos and our place in the universe.", category: "Science", available_quantity: 7, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 4, title: "Mystery of the Night", author: "Agatha Brown", description: "A thrilling mystery set in a small town where nothing is as it seems.", category: "Story", available_quantity: 2, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 5, title: "JavaScript Mastery", author: "Kyle Simpson", description: "Master JavaScript from fundamentals to modern ES6+ features.", category: "Tech", available_quantity: 4, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 6, title: "Biology Basics", author: "Neil Tyson", description: "An introduction to the fundamental concepts of biology and life sciences.", category: "Science", available_quantity: 6, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 7, title: "The Lost Kingdom", author: "Sarah Jones", description: "A fantasy adventure in a magical kingdom lost to time.", category: "Story", available_quantity: 8, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 8, title: "React Development", author: "Dan Abramov", description: "Build modern web applications with React and its ecosystem.", category: "Tech", available_quantity: 5, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 9, title: "Physics for Everyone", author: "Stephen Hawking", description: "Complex physics concepts explained in simple, accessible language.", category: "Science", available_quantity: 3, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 10, title: "Dragon Tales", author: "George Martin", description: "Epic tales of dragons, heroes and ancient magic in a medieval world.", category: "Story", available_quantity: 9, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
  { id: 11, title: "Database Design", author: "C.J. Date", description: "Learn how to design efficient and scalable database systems.", category: "Tech", available_quantity: 2, image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg" },
  { id: 12, title: "Chemistry Lab", author: "Marie Curie", description: "Hands-on chemistry experiments and fundamental chemical principles.", category: "Science", available_quantity: 4, image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg" },
];

export default function BookDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const book = allBooks.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Book not found!</h2>
          <Link href="/books" className="btn btn-primary">Back to Books</Link>
        </div>
      </div>
    );
  }

  const handleBorrow = () => {
    toast.success(`Successfully borrowed "${book.title}"!`);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-10">
        <div className="md:w-1/3">
          <img
            src={book.image_url}
            alt={book.title}
            className="w-full rounded-xl shadow-xl"
          />
        </div>
        <div className="md:w-2/3">
          <h1 className="text-4xl font-bold mb-3">{book.title}</h1>
          <p className="text-lg text-gray-500 mb-2">by {book.author}</p>
          <span className="badge badge-secondary mb-4">{book.category}</span>
          <p className="text-base mb-6">{book.description}</p>
          <p className="text-green-600 font-semibold mb-6">
            {book.available_quantity} copies left
          </p>
          <div className="flex gap-4">
            <button onClick={handleBorrow} className="btn btn-primary">
              Borrow This Book
            </button>
            <Link href="/books" className="btn btn-outline">
              Back to Books
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}