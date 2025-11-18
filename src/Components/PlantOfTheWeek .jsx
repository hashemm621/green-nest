import React, { useState, useEffect } from "react";
import usePlantsData from "../Hooks/usePlantsData"; 
import { FaStar } from "react-icons/fa6";
import MyContainer from "./MyContainer";

const PlantOfTheWeek = () => {
  const { plantsData, loading, error } = usePlantsData();
  const [featuredPlant, setFeaturedPlant] = useState(null);

  useEffect(() => {
    if (plantsData && plantsData.length > 0) {
      
      const randomIndex = Math.floor(Math.random() * plantsData.length);
      setFeaturedPlant(plantsData[randomIndex]);
    }
  }, [plantsData]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!featuredPlant) return null;

  const { plantName,description, category, price, rating, image } = featuredPlant;

  return (
    <MyContainer className="py-12 px-4 bg-green-50 rounded-2xl shadow-md my-10">
      <h2 className="text-4xl font-bold text-[#2f6658] mb-6 text-center">
        🌿 Plant of the Week
      </h2>

      <div className="flex flex-col md:flex-row items-center gap-8">
        <img
          src={image}
          alt={plantName}
          className="w-full md:w-1/2 h-80 object-cover rounded-xl shadow-lg"
        />

        <div className="flex-1">
          <h3 className="text-3xl font-semibold text-[#2f6658] mb-2">{plantName}</h3>
          <p className="text-gray-500 mb-2">{category}</p>
          <p className="text-gray-700 mb-4">Price: ${price}</p>
          <p className="flex items-center gap-2 text-yellow-500">
            Rating: {rating} <FaStar className="inline text-orange-400 ml-1" />
          </p>
          <p><span className="font-semibold">Description: </span>{description.slice(0,200)}... </p>
        </div>
      </div>
    </MyContainer>
  );
};

export default PlantOfTheWeek;
