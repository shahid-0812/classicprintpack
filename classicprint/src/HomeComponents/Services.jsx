import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Headings from '../Components/Headings'


const Services = () => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const data = [
        "Incense Sticks",
        "Namkeen",
        "Spices",
        "Tea & Coffee",
        "Washing Powder",
        "Flour",
        "Sugar",
        "Agro Products",
        "Pan Masala",
        "Pulses",
        "Seeds",
        "Spout",

    ];

    return (
        <div className=' relative flex flex-col max-sm:px-5'>
            <div className='flex flex-col items-center justify-center gap-5  py-30 max-w-6xl mx-auto w-full'>
                <div className="flex flex-col items-center justify-center">
                    <Headings
                        heading='Smart Printing That Truly'
                        subhead='Performs'
                        subtext='Custom packaging thoughtfully designed to attract attention and turn buyers into loyal customers.
'
                    />
                </div>

                <div className="w-full relative group/btn">
                    <div className="flex absolute z-10 justify-between top-1/2 -translate-y-1/2 w-full gap-3 mb-4 opacity-0 group-hover/btn:opacity-100 transition duration-300">
                        <button
                            ref={prevRef}
                            className="cursor-pointer px-3 py-2 bg-white rounded-lg border-2 border-white hover:text-white shadow hover:bg-primary-text transition"
                        >
                            <i className="bi bi-chevron-left"></i>
                        </button>
                        <button
                            ref={nextRef}
                            className="cursor-pointer px-3 py-2 bg-white rounded-lg border-2 border-white hover:text-white shadow hover:bg-primary-text transition"
                        >
                            <i className="bi bi-chevron-right"></i>
                        </button>
                    </div>
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={10}
                        slidesPerView={4}
                        grabCursor={true}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 4 },
                        }}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = prevRef.current;
                            swiper.params.navigation.nextEl = nextRef.current;
                        }}
                    >

                        {
                            data.map((item, index) => (
                                <SwiperSlide key={index} className='p-4 select-none'>
                                    <div className="relative flex flex-col rounded-2xl overflow-hidden group/card border border-blue-200 bg-blue-50/70 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-200/60 transition-all duration-300 cursor-pointer">

                                        {/* Top accent bar */}
                                        <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#2563eb] opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />

                                        {/* Image area */}
                                        <div className="w-full flex items-center justify-center py-10 px-6 bg-white/60">
                                            <div className="relative">
                                                {/* Soft glow behind image */}
                                                <div className="absolute inset-0 rounded-full bg-blue-200/60 blur-xl scale-90 group-hover/card:scale-110 transition-transform duration-500" />
                                                <img
                                                    src={`${item.toLowerCase()}.png`}
                                                    alt=""
                                                    className="relative w-50 h-50 object-contain group-hover/card:scale-110 transition-transform duration-500 drop-shadow-md"
                                                />
                                            </div>
                                        </div>

                                        {/* Label */}
                                        <div className="px-6 py-4 flex items-center justify-between bg-[#1e3a8a] group-hover/card:bg-[#2563eb] transition-colors duration-300">
                                            <span className="text-white font-semibold text-base tracking-wide">
                                                {item}
                                            </span>
                                            <span className="text-white/60 group-hover/card:text-white group-hover/card:translate-x-1 transition-all duration-300 text-lg">
                                                →
                                            </span>
                                        </div>
                                    </div>
                                </SwiperSlide>


                            ))}
                    </Swiper>
                </div>


            </div>

        </div >
    )
}

export default Services

