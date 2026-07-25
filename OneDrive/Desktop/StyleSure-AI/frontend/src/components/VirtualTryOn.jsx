export default function VirtualTryOn() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        👗 Virtual Try-On Preview
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="text-center">

          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500"
            className="rounded-xl"
          />

          <p className="mt-3 font-semibold">
            Original Selfie
          </p>

        </div>

        <div className="text-center">

          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500"
            className="rounded-xl"
          />

          <p className="mt-3 font-semibold">
            AI Outfit Preview
          </p>

        </div>

      </div>

    </div>
  );
}