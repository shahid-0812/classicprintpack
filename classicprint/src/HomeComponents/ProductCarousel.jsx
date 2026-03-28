import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

const products = [
    "/agarbatti.png",
    "/snacks.png",
    "/tea.png",
    "/washingpowder.png",
    "/flour.png",

];
export default function ProductCarousel() {
    return (
        <div className="w-full flex items-center justify-center">
            <Swiper
                modules={[EffectCoverflow]}
                effect="coverflow"
                centeredSlides={true}
                slidesPerView={3}
                loop={true}
                grabCursor={true}
                coverflowEffect={{
                    rotate: 0,
                    stretch: 20,
                    depth: 350,       // important
                    modifier: 2.5,    // important
                    slideShadows: false,
                }}
                className=""
            >
                {products.map((item, index) => (
                    <SwiperSlide
                        key={index}
                        className="flex justify-center items-center transition-all duration-500 opacity-50! scale-90
    [&.swiper-slide-active]:opacity-100!
    [&.swiper-slide-active]:scale-110!"
                    >



                        <img
                            src={item}
                            alt="product"
                            className="w-full h-auto transition-all duration-500"
                        />


                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );

}
