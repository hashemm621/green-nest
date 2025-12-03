import React from "react";
import { GiPlantWatering, GiFlowerPot, GiLeafSwirl } from "react-icons/gi";

const About = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-green-50 to-green-100 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-extrabold text-green-800 mb-4">
          About GreenNest
        </h1>
        <p className="text-gray-700 text-lg md:text-xl">
          Bringing the joy and benefits of indoor plants to your home.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Mission Card */}
        <div className="bg-white shadow-lg rounded-xl p-8 hover:scale-105 transition-transform duration-300">
          <GiPlantWatering className="text-green-600 text-5xl mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
          <p className="text-gray-700">
            To inspire a greener lifestyle by making indoor plants accessible
            and enjoyable for everyone.
          </p>
        </div>

        {/* Why Indoor Plants Card */}
        <div className="bg-white shadow-lg rounded-xl p-8 hover:scale-105 transition-transform duration-300">
          <GiLeafSwirl className="text-green-600 text-5xl mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-3">Why Indoor Plants?</h2>
          <p className="text-gray-700">
            Enhance your space, improve air quality, reduce stress, and boost
            productivity with indoor plants.
          </p>
        </div>

        {/* Vision Card */}
        <div className="bg-white shadow-lg rounded-xl p-8 hover:scale-105 transition-transform duration-300">
          <GiFlowerPot className="text-green-600 text-5xl mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-3">Our Vision</h2>
          <p className="text-gray-700">
            A world where every home is greener, healthier, and more vibrant.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16 text-center">
        <h2 className="text-3xl font-bold text-green-800 mb-4">Join Us</h2>
        <p className="text-gray-700 text-lg">
          Become part of the GreenNest family and start your journey towards a
          greener, happier home. Explore our plants, follow our care guides,
          and enjoy the beauty of nature indoors.
        </p>
      </div>
    </div>
  );
};

export default About;
