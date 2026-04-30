import Link from "next/link";

const featuredBooks = [
  {
    id: 1,
    title: "The Great Adventure",
    author: "John Smith",
    category: "Story",
    image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg",
  },
  {
    id: 2,
    title: "Python Programming",
    author: "Jane Doe",
    category: "Tech",
    image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg",
  },
  {
    id: 3,
    title: "The Universe Explained",
    author: "Carl Sagan",
    category: "Science",
    image_url: "https://covers.openlibrary.org/b/id/8739161-L.jpg",
  },
  {
    id: 4,
    title: "Mystery of the Night",
    author: "Agatha Brown",
    category: "Story",
    image_url: "https://covers.openlibrary.org/b/id/8091016-L.jpg",
  },
];

export default function Home() {
  return (
    <div>
      {/* Banner */}
      <div className="hero min-h-[60vh] bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Find Your Next Read</h1>
            <p className="py-6">
              Explore thousands of books and borrow them digitally. Your next
              favorite book is just a click away!
            </p>
            <Link href="/books" className="btn btn-primary">
              Browse Now
            </Link>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="bg-primary text-primary-content py-2 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          🆕 New Arrivals: The Great Adventure | Python Programming | Mystery of
          the Night | ⭐ Special Discount on Memberships | 📚 1000+ Books
          Available
        </div>
      </div>

      {/* Featured Books */}
      <div className="container mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold text-center mb-8">Featured Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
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
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-base-200 py-10">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6">
              <div className="text-5xl mb-4">📖</div>
              <h3 className="text-xl font-bold">1000+ Books</h3>
              <p>Access a vast collection of books across all genres.</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold">Instant Borrow</h3>
              <p>Borrow any book instantly with just one click.</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-bold">Secure Platform</h3>
              <p>Your data is safe and secure with us.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="container mx-auto px-4 py-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="mb-6">Subscribe to get notified about new arrivals and offers.</p>
        <div className="flex justify-center gap-2">
          <input type="email" placeholder="Enter your email" className="input input-bordered w-64" />
          <button className="btn btn-primary">Subscribe</button>
        </div>
      </div>
    </div>
  );
}