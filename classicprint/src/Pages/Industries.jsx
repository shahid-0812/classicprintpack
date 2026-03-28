import React, { useState } from 'react'
import { motion } from 'framer-motion'

const Industries = () => {
    const industries = [
        {
            title: "Incense Sticks",
            image: "/packages/agarbatti.png",
        },
        {
            title: "Namkeen",
            image: "/packages/namkeen.png",
        },
        {
            title: "Spices",
            image: "/packages/spices.png",
        },
        {
            title: "Tea & Coffee",
            image: "/packages/tea.png",
        },
        {
            title: "Washing Powder",
            image: "/packages/washing-powder.png",
        },
        {
            title: "Flour",
            image: "/packages/flour.png",
        },
        {
            title: "Sugar",
            image: "/packages/sugar.png",
        },
        {
            title: "Agro Products",
            image: "/packages/agro-products.png",
        },
        {
            title: "Pan Masala",
            image: "/packages/pan-masala.png",
        },
        {
            title: "Pulses",
            image: "/packages/pulses.png",
        },
        {
            title: "Seeds",
            image: "/packages/seeds.png",
        },
        {
            title: "Spout",
            image: "/packages/spout.png",
        },
    ];

    const [hovered, setHovered] = useState(null);

    return (
        <div className=" bg-[#f8f9fb] py-50 max-sm:py-30 max-sm:px-5 ">
            <style>{`
        

        @keyframes floatUp {
          0% { transform: translateY(0px) rotate(-4deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
          100% { transform: translateY(0px) rotate(-4deg); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .card-enter {
          animation: fadeSlideIn 0.5s ease both;
        }
      `}
            </style>


            <div className="max-w-6xl mb-8 mx-auto text-center md:text-left">

                <p className="text-sm font-bold tracking-[0.15em] text-[#2563eb] uppercase mb-3">
                    Our Expertise
                </p>
                <h1 className="text-4xl md:text-5xl font-bold">
                    Industries We Serve
                </h1>
                <p className="mt-4 text-slate-500 max-w-2xl text-lg leading-relaxed md:text-left text-center">
                    Providing top-tier packaging and printing solutions customized perfectly to the needs of these diverse sectors.
                </p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {industries.map((item, i) => (
                    <motion.div
                        key={i}
                        className="card-enter"
                        style={{ animationDelay: `${i * 0.05}s` }}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                        whileHover={{ y: -8 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                        <div className="relative flex flex-col rounded-3xl overflow-hidden group bg-white border border-blue-100 shadow-sm hover:shadow-2xl hover:shadow-blue-200/40 transition-all duration-300 cursor-pointer h-full">

                            {/* Top accent bar */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#2563eb] to-[#60a5fa] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                            {/* Image area */}
                            <div className="w-full h-60 flex items-center justify-center p-8 bg-blue-50/40 relative overflow-hidden">
                                {/* Decorative BG circle */}
                                <div className="absolute inset-0 rounded-full bg-blue-200/40 blur-2xl scale-[0.6] group-hover:scale-80 group-hover:bg-blue-300/30 transition-all duration-700" />


                                <img
                                    src={item.image}
                                    alt={item}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                    className="relative z-10 w-50 h-50 object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_10px_15px_rgba(0,0,0,0.1)]"
                                />

                                <div className="hidden absolute inset-0 items-center justify-center text-blue-200 opacity-50 z-0">
                                    <i className="bi bi-box-seam text-[100px]"></i>
                                </div>
                            </div>


                            <div className="p-6  flex items-center justify-between border-t border-slate-50 bg-white group-hover:bg-linear-to-r group-hover:from-white group-hover:to-blue-50/30 transition-colors duration-300 mt-auto">
                                <h3 className="text-xl font-bold text-slate-800 tracking-tight group-hover:text-[#1e3a8a] transition-colors">
                                    {item.title}
                                </h3>

                                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-50 text-blue-500 group-hover:bg-[#2563eb] group-hover:text-white transition-all duration-300 transform group-hover:translate-x-1 shadow-sm">
                                    <i className="bi bi-arrow-right font-bold text-lg"></i>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

        </div>
    )
}

export default Industries
