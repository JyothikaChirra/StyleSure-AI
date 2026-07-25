import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Upload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const uploadImage = async () => {
  if (!image) {
    alert("Please select an image first.");
    return;
  }

  const formData = new FormData();
  formData.append("image", image);

  try {
    const res = await axios.post(
      "http://localhost:5000/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log(res.data);

    // Store uploaded image path
    localStorage.setItem("uploadedImage", res.data.path);

    // Go to AI analyzing page
    navigate("/analyzing");

  } catch (err) {
    console.error(err);
    alert("Upload failed");
  }
};
  return (
    <div className="min-h-screen flex justify-center items-center bg-pink-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-[420px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          Upload Selfie
        </h1>

        <label className="block mb-2 font-semibold">
          Choose Your Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-2 cursor-pointer"
        />

        {preview && (
          <div className="mt-5">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-72 object-cover rounded-xl border"
            />
          </div>
        )}

        <button
          onClick={uploadImage}
          disabled={!image}
          className={`mt-6 w-full py-3 rounded-xl text-white font-semibold ${
            image
              ? "bg-pink-600 hover:bg-pink-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Upload Image
        </button>

      </div>
    </div>
  );
}