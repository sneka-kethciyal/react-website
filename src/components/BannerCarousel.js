import React from "react";
import { Carousel } from "antd";
import "./BannerCarousel.css";

function BannerCarousel() {
  return (
    <div className="banner-wrapper">
      <Carousel autoplay autoplaySpeed={3000} dots>

        <div className="banner-slide">
          <img
            src="/assets/images/c1.jpg"
            alt="Banner 1"
            className="banner-img"
          />
        </div>

        <div className="banner-slide">
          <img
            src="/assets/images/c2.jpg"
            alt="Banner 2"
            className="banner-img"
          />
        </div>

        <div className="banner-slide">
          <img
            src="/assets/images/c3.jpg"
            alt="Banner 3"
            className="banner-img"
          />
        </div>

        <div className="banner-slide">
          <img
            src="/assets/images/c4.jpg"
            alt="Banner 4"
            className="banner-img"
          />
        </div>

      </Carousel>
    </div>
  );
}

export default BannerCarousel; 