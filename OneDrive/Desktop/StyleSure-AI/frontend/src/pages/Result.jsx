import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Result() {
  const navigate = useNavigate();
  const image = localStorage.getItem("uploadedImage");
const outfit = JSON.parse(localStorage.getItem("selectedOutfit"));
  const [result, setResult] = useState(null);

  useEffect(() => {
    api
      .post("/analyze")
      .then((res) => {
        setResult(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  if (!result) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-bold">Analyzing...</h2>
      </div>
    );
  }
console.log(result.outfits);
  return (
    <div className="min-h-screen bg-pink-50 flex justify-center items-center p-8">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-[650px]">

        <h1 className="text-3xl font-bold text-center">
          StyleSure AI Result
        </h1>

        {image && (
          <img
            src={image}
            alt="Uploaded"
            className="mt-5 rounded-xl w-full"
          />
        )}

        <div className="mt-6 space-y-3">

          <h2 className="text-5xl font-bold text-pink-600">
            {result.confidence}%
          </h2>

          <p><strong>Body Type:</strong> {result.bodyType}</p>

          <p><strong>Occasion:</strong> {result.occasion}</p>

          <p><strong>Color Match:</strong> {result.colorMatch}</p>

          <p><strong>Recommendation:</strong> {result.recommendation}</p>

          <h3 className="text-xl font-bold mt-6">
            AI Suggestions
          </h3>

          <ul className="list-disc ml-6">
            {result.suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>

          <h3 className="text-2xl font-bold mt-8">
            Recommended Accessories
          </h3>

          <div className="grid grid-cols-3 gap-4">

            {result.outfits.map((item, index) => (

              <div
                key={index}
                className="border rounded-xl p-3 shadow text-center"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-36 w-full object-cover rounded-lg"
                />

                <h4 className="mt-3 font-semibold">
                  {item.name}
                </h4>

<button
  onClick={() => {
    localStorage.setItem(
      "selectedOutfit",
      JSON.stringify(item)
    );
    navigate("/tryon");
  }}
  className="mt-3 bg-pink-600 text-white px-4 py-2 rounded-lg w-full"
>
  Try On
</button>

              </div>

            ))}

          </div>

        </div>

      </div>
    </div>
  );
}