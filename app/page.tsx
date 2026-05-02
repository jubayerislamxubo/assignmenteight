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
      <div className="hero min-h-[60vh] bg-gradient-to-br from-emerald-50 to-teal-100">
        <div className="hero-content text-center">
          <div className="max-w-lg">
            <h1 className="text-5xl font-extrabold text-emerald-800 leading-tight">
              Discover & Borrow <br /> Books Digitally
            </h1>
            <p className="py-6 text-emerald-700 text-lg">
              LibroVault gives you access to thousands of books at your fingertips. 
              Read more, explore more!
            </p>
            <Link href="/books" className="btn bg-emerald-700 text-white hover:bg-emerald-800 px-8">
              Explore Library
            </Link>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="bg-emerald-700 text-white py-2 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          📚 New Arrivals: The Great Adventure | Python Programming | Mystery of
          the Night | ⭐ Special Discount on Memberships | 🏛️ 1000+ Books
          Available at LibroVault
        </div>
      </div>

      {/* Featured Books */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-extrabold text-center text-emerald-800 mb-2">
          Featured Books
        </h2>
        <p className="text-center text-gray-500 mb-8">Hand-picked titles just for you</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
            <div key={book.id} className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow border border-emerald-100">
              <figure>
                <img src={book.image_url} alt={book.title} className="h-48 w-full object-cover" />
              </figure>
              <div className="card-body p-4">
                <h2 className="card-title text-sm font-bold">{book.title}</h2>
                <p className="text-xs text-gray-500">{book.author}</p>
                <span className="badge bg-emerald-100 text-emerald-700 border-none">{book.category}</span>
                <div className="card-actions justify-end mt-2">
                  <Link href={`/books/${book.id}`} className="btn bg-emerald-700 text-white btn-sm hover:bg-emerald-800 border-none">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-emerald-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center text-emerald-800 mb-2">Why LibroVault?</h2>
          <p className="text-center text-gray-500 mb-8">The smartest way to borrow books</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <div className="text-5xl mb-4">📖</div>
              <h3 className="text-xl font-bold text-emerald-800">1000+ Books</h3>
              <p className="text-gray-500 mt-2">Access a vast collection across all genres.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-emerald-800">Instant Borrow</h3>
              <p className="text-gray-500 mt-2">Borrow any book instantly with one click.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <div className="text-5xl mb-4">🔐</div>
              <h3 className="text-xl font-bold text-emerald-800">100% Secure</h3>
              <p className="text-gray-500 mt-2">Your data is always safe with us.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-3xl font-extrabold text-emerald-800 mb-2">Stay in the Loop</h2>
        <p className="text-gray-500 mb-6">Get notified about new arrivals and exclusive offers.</p>
        <div className="flex justify-center gap-2">
          <input type="email" placeholder="Enter your email address" className="input input-bordered w-72 focus:border-emerald-500" />
          <button className="btn bg-emerald-700 text-white hover:bg-emerald-800 border-none">Subscribe</button>
        </div>
      </div>
    </div>
  );
}