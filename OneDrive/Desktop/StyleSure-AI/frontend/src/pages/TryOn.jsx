export default function TryOn() {
  const uploadedImage = localStorage.getItem("uploadedImage");

  const product = JSON.parse(
    localStorage.getItem("selectedProduct")
  );

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-3xl font-bold">
          No Product Selected
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pink-50 flex justify-center items-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-[700px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          Virtual Try-On
        </h1>

        <div className="flex justify-center">
          <img
            src={uploadedImage}
            alt="Uploaded"
            className="rounded-xl w-[350px] shadow-lg"
          />
        </div>

        <div className="text-center mt-6">
          <h2 className="text-2xl font-bold">
            {product.name}
          </h2>

          <p className="text-pink-600 text-xl font-semibold mt-2">
            {product.price}
          </p>

          <p className="mt-4 text-gray-600">
            AI Virtual Try-On preview is under processing.
          </p>

          <div className="mt-6">
            <h3 className="text-4xl font-bold text-pink-600">
              92%
            </h3>

            <p className="font-semibold">
              Style Confidence Score
            </p>

            <p className="mt-2">✔ Excellent Match</p>
            <p>🎉 Party Wear</p>
            <p>💖 Highly Recommended</p>
          </div>
        </div>

      </div>
    </div>
  );
}