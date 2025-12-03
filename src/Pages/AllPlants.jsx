import React, { useState, useMemo } from "react";
import usePlantsData from "../Hooks/usePlantsData";
import MyContainer from "../Components/MyContainer";
import Plants from "../Components/Plants";
import Loading from "./Loading";

const AllPlants = () => {
  const { plantsData, loading, error } = usePlantsData();

  // Filter & Sorting State
  const [filter, setFilter] = useState("all"); // category
  const [sortOrder, setSortOrder] = useState("asc"); // asc or desc

  // Extract unique categories from plantsData
  const categories = useMemo(() => {
    if (!plantsData || plantsData.length === 0) return ["all"];
    const uniqueCats = Array.from(
      new Set(plantsData.map((plant) => plant.category).filter(Boolean))
    );
    return ["all", ...uniqueCats];
  }, [plantsData]);

  // Filtered and sorted plants
  const displayedPlants = useMemo(() => {
    let filtered = plantsData;

    // Filtering
    if (filter !== "all") {
      filtered = filtered.filter((plant) => plant.category === filter);
    }

    // Sorting by plantName safely
    filtered.sort((a, b) => {
      const nameA = a.plantName ?? "";
      const nameB = b.plantName ?? "";
      return sortOrder === "asc"
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });

    return filtered;
  }, [plantsData, filter, sortOrder]);

  return (
    <MyContainer>
      <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2f6658] mt-20">
        All Plants
      </h2>
      <p className="text-gray-700 mt-5 max-w-5xl mx-auto text-center text-lg md:text-xl">
        Explore our wide variety of indoor plants and find the perfect one for your
        home. From air-purifying plants to beautiful flowering varieties, we have
        something for every plant lover!
      </p>

      {/* Filter & Sort Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-12 mb-6 gap-4">
        <div>
          <label className="font-semibold mr-2">Filter by Category:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded p-2"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold mr-2">Sort by Name:</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 rounded p-2"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <h2 className="font-bold text-2xl mt-12 mb-6">
        Find Plants ({displayedPlants.length})
      </h2>

      <div className="my-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {loading ? (
          Array(8)
            .fill(0)
            .map((_, i) => <Loading key={i} />)
        ) : error ? (
          <p className="text-4xl text-red-500">{error}</p>
        ) : displayedPlants.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">No plants found.</p>
        ) : (
          displayedPlants.map((plants) => (
            <Plants key={plants.plantId} plants={plants} />
          ))
        )}
      </div>
    </MyContainer>
  );
};

export default AllPlants;
