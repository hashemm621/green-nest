import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router";
import usePlantsData from "../Hooks/usePlantsData";
import { FaStar } from "react-icons/fa6";
import SimpleLoading from "./SimpleLoading";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/AuthContext";

const PlantDetails = () => {
  const { plantsData, loading, error } = usePlantsData();
  const { id } = useParams();
  const navigate = useNavigate();
  const {user} = useContext(AuthContext)

  if (loading) return <SimpleLoading />;
  if (error)
    return <p className="text-4xl text-red-500 text-center mt-20">{error}</p>;

  const selectedPlant = plantsData.find(
    plant => plant.plantId === parseInt(id)
  );
  if (!selectedPlant)
    return <p className="text-center text-gray-600 mt-20">No plant found</p>;

  const {
    plantName,
    category,
    price,
    rating,
    availableStock,
    careLevel,
    description,
    image,
    providerName,
  } = selectedPlant;

  const BookSubmit = e => {
    if(!user){
     return navigate('/login')
    }
    e.preventDefault();
    const name = e.target.name.value
    const email = e.target.email.value 

    toast.success(`${name} Your Booking is Placed in ${email}`)
    e.target.reset()
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="relative rounded-2xl shadow-lg overflow-hidden">
          <img
            src={image}
            alt={plantName}
            className="w-full h-80 sm:h-96 md:h-[500px] object-cover"
          />
        </div>

        <div className="flex flex-col justify-start">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#2f6658] mb-3">
            {plantName}
          </h1>
          <p className="text-gray-500 text-lg mb-4">{category}</p>

          <p className="mb-6 text-gray-700">{description}</p>

          <ul className="space-y-2 mb-6 text-gray-700">
            <li>
              🌱 <strong>Care Level:</strong> {careLevel}
            </li>
            <li>
              💰 <strong>Price:</strong> ${price}
            </li>
            <li>
              ⭐ <strong>Rating:</strong> {rating}{" "}
              <FaStar className="inline text-orange-400 ml-1" />
            </li>
            <li>
              📦 <strong>Available Stock:</strong> {availableStock}
            </li>
            <li>
              👨‍🌾 <strong>Provider:</strong> {providerName}
            </li>
          </ul>

          <button
            onClick={() => navigate(-1)}
            className="bg-[#2f6658] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#255144] transition-colors w-full md:w-auto text-center">
            Go Back
          </button>
        </div>
      </div>
      <form onSubmit={BookSubmit} className="flex justify-center items-center mt-20">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend">Book Consultation</legend>

          <label className="label">Name</label>
          <input
            type="text"
            className="input"
            name="name"
            placeholder="Enter your Name"
          />

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            name="email"
            placeholder="Enter your Email"
          />

          <button className="btn bg-[#2f6658] text-base-100 mt-4">
            Book Now
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default PlantDetails;
