import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Floral Maxi Dress",
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500",
    overlay: "/outfits/floral_dress.jpg",
  },
  {
    id: 2,
    name: "Casual Denim Jacket",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500",
    overlay: "/outfits/denemj.jpg",
  },
  {
    id: 3,
    name: "White Sneakers",
    price: "₹1,799",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    overlay: "/outfits/sneakers.jpg",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-pink-600 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">StyleSure AI</h1>

        <button className="bg-white text-pink-600 px-4 py-2 rounded-lg font-semibold">
          Login
        </button>
      </nav>

      {/* Hero */}
      <div className="text-center py-10">
        <h2 className="text-4xl font-bold">
          Shop with <span className="text-pink-600">Confidence</span>
        </h2>

        <p className="mt-3 text-gray-600">
          Try outfits virtually before buying.
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 pb-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-72 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="font-bold text-lg">{product.name}</h3>

              <p className="text-pink-600 font-semibold">
                {product.price}
              </p>

              <Link
                to="/product"
                state={{ product }}
              >
                <button className="mt-4 w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700">
                  View Product
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}