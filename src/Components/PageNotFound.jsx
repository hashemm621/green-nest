import React from "react";
import { Link } from "react-router";

const PageNotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 text-center px-4">
      <h1 className="text-9xl font-bold text-[#2f6658]">404</h1>
      <h2 className="text-3xl font-semibold mt-4 text-gray-700">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-500 mt-2 mb-6">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="btn bg-[#2f6658] text-white hover:bg-[#255144] transition-colors">
        Go Back Home
      </Link>
    </div>
  );
};

export default PageNotFound;
