import React from "react";
import usePlantsData from "../Hooks/usePlantsData";
import MyContainer from "../Components/MyContainer";
import Plants from "../Components/Plants";
import Loading from "./Loading";

const AllPlants = () => {
  const { plantsData, loading, error } = usePlantsData();

  return (
    <MyContainer>
      <h2 className="font-bold text-2xl mt-12">
        Find Plants({plantsData.length})
      </h2>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {loading ? (
          Array(8)
            .fill(0)
            .map((_, i) => <Loading key={i} />)
        ) : error ? (
          <p className="text-4xl text-red-500">{error}</p>
        ) : (
          plantsData.map(plants => (
            <Plants
              key={plants.plantId}
              plants={plants}
            />
          ))
        )}
      </div>
    </MyContainer>
  );
};

export default AllPlants;
