import { Link, useLocation } from "react-router-dom";

export default function Product() {
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-bold">No product selected.</h2>
      </div>
    );
  }

  // Save selected product
  const handleTryOn = () => {
    localStorage.setItem(
      "selectedProduct",
      JSON.stringify(product)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-8">
      <div className="bg-white rounded-2xl shadow-xl max-w-5xl w-full grid md:grid-cols-2 overflow-hidden">

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />

        {/* Product Details */}
        <div className="p-8">
          <h1 className="text-3xl font-bold">
            {product.name}
          </h1>

          <p className="text-pink-600 text-2xl font-bold mt-2">
            {product.price}
          </p>

          <p className="mt-5 text-gray-600">
            Experience AI-powered virtual try-on with StyleSure AI.
            Check how this outfit looks on you before buying and get
            personalized recommendations.
          </p>

          <div className="mt-8">
            <h3 className="font-semibold mb-3">
              Why StyleSure AI?
            </h3>

            <ul className="list-disc ml-5 text-gray-600">
              <li>Virtual Try-On</li>
              <li>AI Confidence Score</li>
              <li>Body Type Matching</li>
              <li>Occasion Recommendation</li>
            </ul>
          </div>

          <Link
            to="/upload"
            state={{ product }}
            onClick={handleTryOn}
          >
            <button className="mt-8 w-full bg-pink-600 text-white py-3 rounded-xl hover:bg-pink-700 transition">
              Try with StyleSure AI
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}