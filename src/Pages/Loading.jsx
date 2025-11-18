import React from "react";

const Loading = () => {
  return (
    <div className="card bg-base-100 shadow-sm animate-pulse">
      <figure>
        <div className="h-72 w-full bg-gray-300 rounded-md"></div>
      </figure>

      <div className="card-body">
        <h2 className="card-title text-gray-400">
          <div className="h-6 w-3/4 bg-gray-300 rounded"></div>
          <div className="badge bg-gray-300 text-gray-300 ml-2"> </div>
        </h2>

        <p className="h-4 w-1/2 bg-gray-300 rounded my-2"></p>

        <div className="card-actions justify-between">
          <div className="badge bg-gray-300 text-gray-300 px-5 py-3"> </div>
          <div className="badge bg-gray-300 text-gray-300 px-5 py-3"> </div>
        </div>

        <div className="btn border-0 bg-gray-300 text-gray-300 mt-4 cursor-not-allowed">
          {" "}
        </div>
      </div>
    </div>
  );
};

export default Loading;
