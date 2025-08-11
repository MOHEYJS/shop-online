// HeroSection.js
import React from "react";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./HeroSection.css";
import slider1 from "../images/icons/slider1.png";
import slider2 from "../images/icons/slider2.png";
import slider3 from "../images/icons/slider3.png";
import slider4 from "../images/icons/slider4.png";
import slider5 from "../images/icons/slider5.png";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const HeroSection = () => {
  return (
    <section className="hero-section container mt-4 mb-5">
      <Swiper
        slidesPerView={3} // 3 صور في السطر
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 1 }, // موبايل صغير
          576: { slidesPerView: 2 }, // موبايل كبير
          768: { slidesPerView: 3 }, // تابلت
          992: { slidesPerView: 4 }, // لابتوب صغير
          1200: { slidesPerView: 5 }, // شاشات كبيرة
        }} // مسافة بين الصور
        navigation
        loop={true}
        modules={[Navigation]}>
        <SwiperSlide>
          <img src={slider1} alt="Slide 1" className="w-100 rounded" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={slider4} alt="Slide 4" className="w-100 rounded" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={slider5} alt="Slide 5" className="w-100 rounded" />
        </SwiperSlide>
        {/* تقدر تضيف باقي الصور بنفس الشكل */}

        <SwiperSlide>
          <img src={slider2} alt="Slide 5" className="w-100 rounded" />
        </SwiperSlide>

        <SwiperSlide>
          <img src={slider3} alt="Slide 5" className="w-100 rounded" />
        </SwiperSlide>

        <SwiperSlide>
          <img src={slider5} alt="Slide 5" className="w-100 rounded" />
        </SwiperSlide>
      </Swiper>
    </section>
  );
};

export default HeroSection;
