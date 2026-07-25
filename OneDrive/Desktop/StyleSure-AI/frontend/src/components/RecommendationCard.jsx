export default function RecommendationCard({
  title,
  price,
  image
}) {
  return (

    <div className="bg-white rounded-xl shadow-lg overflow-hidden">

      <img
        src={image}
        className="h-60 w-full object-cover"
      />

      <div className="p-4">

        <h2 className="font-bold">
          {title}
        </h2>

        <p className="text-pink-600 font-bold">
          {price}
        </p>

      </div>

    </div>

  );
}