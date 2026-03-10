import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { cardDetails } from "../../assets/cardDetails";
import Card2 from "../Card2/Card2";

const Horizontal = () => {
  return (
    <div className="py-20 px-10 bg-[#f4f4f4] bg-gradient-to-r from-[#96adf8] to-[#001c8d] min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-16 text-white">
        COURSES OFFERED
      </h1>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-10"
      >
        {cardDetails.map((card, index) => (
          <SwiperSlide key={index}>
            <div className="flex justify-center">
              <Card2
                title={card.title}
                img={card.img}
                dec={card.dec}
                bg={card.bg}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Horizontal;
