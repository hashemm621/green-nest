import React from "react";
import MyContainer from "./MyContainer";

const experts = [
  {
    id: 1,
    name: "Alice Green",
    specialization: "Indoor Plants Specialist",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 2,
    name: "Bob Fern",
    specialization: "Succulents & Cacti",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Clara Bloom",
    specialization: "Ornamental Plants",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 4,
    name: "David Leaf",
    specialization: "Gardening Consultant",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
  },
];

const GreenExperts = () => {
  return (
    <section className="py-16 bg-[#f0f9f4]">
      <MyContainer>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2f6658] mb-10">
          🌿 Meet Our Green Experts
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:scale-105 transition-transform duration-300"
            >
              <img
                src={expert.image}
                alt={expert.name}
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4 border-4 border-green-100"
              />
              <h3 className="text-xl font-semibold text-[#2f6658] mb-1">
                {expert.name}
              </h3>
              <p className="text-gray-600">{expert.specialization}</p>
            </div>
          ))}
        </div>
      </MyContainer>
    </section>
  );
};

export default GreenExperts;
