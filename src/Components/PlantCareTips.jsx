import React from "react";
import MyContainer from "./MyContainer";
import { FaTint, FaSun, FaLeaf } from "react-icons/fa"; 
import { motion } from "framer-motion";



const tipsData = [
  {
    id: 1,
    title: "Watering",
    description:
      "Water your plants 2-3 times a week depending on the weather and soil moisture. Always check the topsoil before watering.",
    icon: <FaTint className="text-blue-400 text-4xl mb-3" />,
  },
  {
    id: 2,
    title: "Sunlight",
    description:
      "Most plants love indirect sunlight. Avoid keeping them under harsh afternoon rays to prevent leaf burn.",
    icon: <FaSun className="text-yellow-400 text-4xl mb-3" />,
  },
  {
    id: 3,
    title: "Fertilizing",
    description:
      "Use organic fertilizer once every 3-4 weeks during the growing season for healthy and vibrant plants.",
    icon: <FaLeaf className="text-green-300 text-4xl mb-3" />,
  },
];

const PlantCareTips = () => {
  return (
    <section className="bg-[#f5faf7] py-16">
      <MyContainer>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2f6658] mb-10">
          🌿 Plant Care Tips
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {tipsData.map((tip) => (
            <motion.div
              key={tip.id}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white rounded-2xl shadow-md p-6 text-center border border-green-100 hover:shadow-xl hover:bg-[#eaf5f0] transition-all duration-300"
            >
              <div className="flex justify-center">{tip.icon}</div>
              <h3 className="text-xl font-semibold text-[#2f6658] mb-3">
                {tip.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{tip.description}</p>
            </motion.div>
          ))}
        </div>
      </MyContainer>
    </section>
  );
};

export default PlantCareTips;
