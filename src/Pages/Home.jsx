import React from "react";
import usePlantsData from "../Hooks/usePlantsData";
import Slider from "../Components/Slider";
import TopRatedPlant from "../Components/TopRatedPlant";
import MyContainer from "../Components/MyContainer";
import Marquee from "react-fast-marquee";
import Loading from "./Loading";
import SimpleLoading from "./SimpleLoading";
import PlantCareTips from "../Components/PlantCareTips";
import GreenExperts from "../Components/GreenExperts";
import PlantOfTheWeek from "../Components/PlantOfTheWeek ";

const Home = () => {
  const { plantsData, loading, error } = usePlantsData();
  const topRatedPlants = plantsData
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  return (
    
    <div className="">
      <Slider />

      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2f6658] mt-20">
          Discount Offer !!
        </h2>
      <MyContainer className="mt-5 flex">
        <div className="bg-[#2f6658] text-base-100 font-semibold text-2xl btn btn-disabled cursor-text">
          75% off
        </div>
        {loading ? (
          <SimpleLoading />
        ) : error ? (
          <p className="text-4xl text-red-500">{error}</p>
        ) : (
          <Marquee>
            {plantsData.map(plants => (
              <p
                className="font-semibold mr-5 text-[#2f6658]"
                key={plants.plantId}>
                Name:{plants.plantName} -- Category:{plants.category}.
              </p>
            ))}
          </Marquee>
        )}
      </MyContainer>
      </div>

      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2f6658] mt-20">
         Latest Plants
        </h2>
        <MyContainer className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {loading ? (
          Array(8)
            .fill(0)
            .map((_, i) => <Loading key={i} />)
        ) : error ? (
          <p className="text-4xl text-red-500">{error}</p>
        ) : (
          topRatedPlants.map(plants => (
            <TopRatedPlant
              key={plants.plantId}
              plants={plants}
            />
          ))
        )}
      </MyContainer>
      </div>
      <PlantCareTips/>

      <GreenExperts/>
      <PlantOfTheWeek/>
    </div>
  );
};

export default Home;
