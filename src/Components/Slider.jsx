import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import plant1 from "../assets/plant1.jpg";
import plant2 from "../assets/plant2.jpg";
import plant3 from "../assets/plant3.jpg";

const Slider = () => {
  const slides = [
    {
      image: plant1,
      slogan: "Bring Nature Closer to Your Home 🌿",
    },
    {
      image: plant2,
      slogan: "Grow Happiness, One Leaf at a Time 🍃",
    },
    {
      image: plant3,
      slogan: "Nurture Green, Nurture Life 🌱",
    },
  ];

  return (
    <div className="relative w-full h-[90vh]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="mySwiper">
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative h-[90vh] bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url(${slide.image})` }}>
              <div className="absolute inset-0 bg-linear-to-b from-black/40 to-black/20"></div>

              <div className="relative z-10 text-center text-white px-10">
                <h1 className="text-3xl md:text-6xl font-bold drop-shadow-lg animate-fadeInUp mt-96">
                  {slide.slogan}
                </h1>
              </div>
            </div>
          </SwiperSlide>
        ))}
        <div className="swiper-button-prev hidden md:flex"></div>
        <div className="swiper-button-next hidden md:flex"></div>
      </Swiper>
    </div>
  );
};

export default Slider;
