import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Analyzing() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/result");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-pink-50">
      <div className="animate-spin rounded-full h-24 w-24 border-8 border-pink-300 border-t-pink-600"></div>

      <h1 className="text-3xl font-bold mt-8">
        AI is analyzing your style...
      </h1>

      <p className="text-gray-500 mt-2">
        Please wait...
      </p>
    </div>
  );
}