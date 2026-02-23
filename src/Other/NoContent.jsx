import React from "react";
import { useNavigate } from "react-router-dom";

const NoContent = () => {
    const navigate = useNavigate();
    function HomeNav() {
        navigate('/');   
    }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0F0F0F] text-white px-10">

      <h1 className="text-6xl font-bold"><i className="fa-solid fa-ban text-red-500 text-6xl mb-2"></i>Error 404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>

      <p className="text-gray-400 text-center max-w-md mb-4">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <a
        onClick={HomeNav}
        className="bg-red-500 hover:bg-red-600 transition px-6 py-2 rounded-lg font-medium"
      >
        Go Back Home
      </a>

    </div>
  );
};

export default NoContent;