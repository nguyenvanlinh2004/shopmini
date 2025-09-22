import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import banner from "../../../../../../assets/images/banner2.jpg";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Typography } from "@mui/material";

// nút trái
const PrevArrow = (props: any) => {
  const { onClick } = props;
  return (
    <div
      className="absolute top-1/2 left-4 -translate-y-1/2 z-20 
                 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 
                 cursor-pointer flex items-center justify-center"
      onClick={onClick}
    >
      <FaChevronLeft size={20} />
    </div>
  );
};

// nút phải
const NextArrow = (props: any) => {
  const { onClick } = props;
  return (
    <div
      className="absolute top-1/2 right-4 -translate-y-1/2 z-20 
                 bg-black/40 hover:bg-black/60 text-white rounded-full p-3 
                 cursor-pointer flex items-center justify-center"
      onClick={onClick}
    >
      <FaChevronRight size={20} />
    </div>
  );
};

const Silde: React.FC = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    adaptiveHeight: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  return (
    <div className="relative mb-10">
      <Slider {...settings}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i}>
            <img
              src={banner}
              alt={`banner ${i}`}
              className="w-full h-[450px] object-cover items-center"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Silde;
