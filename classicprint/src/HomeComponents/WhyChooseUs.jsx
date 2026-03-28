import React from 'react'
import Headings from '../Components/Headings'

const WhyChooseUs = () => {
    const features = [
        {
            title: "Low Minimum Orders",
            description: "Start small. Test your product without heavy investment.",
            icon: "fa-solid fa-boxes-stacked"
        },
        {
            title: "Fast Turnaround Time",
            description: "Quick printing and delivery to help you launch on time.",
            icon: "fa-solid fa-truck-fast"
        },
        {
            title: "Premium Print Quality",
            description: "Sharp colors, strong materials, and professional finishing.",
            icon: "fa-solid fa-award"
        },
        {
            title: "Eco-Friendly Options",
            description: "Sustainable materials available for responsible brands.",
            icon: "fa-solid fa-leaf"
        }
    ];
    return (
        <div className='hero-bg  relative flex flex-col '>
            <div className='flex flex-col items-center justify-center gap-5  py-50 max-w-6xl mx-auto w-full'>
                <div className="flex flex-col items-center justify-center">
                    <Headings
                        heading='Why Growing Brands'
                        subhead='Choose Us'
                        subtext='We help brands launch faster with high-quality digital and flexo packaging. Low minimum orders and reliable delivery.'

                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-lg:px-5">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="group relative flex flex-col gap-4 p-8 bg-blue-50/70 border border-blue-200 rounded-2xl hover:border-blue-400 hover:shadow-lg hover:shadow-blue-200/50 transition-all duration-300 overflow-hidden  cursor-pointer"
                        >
                            {/* Top accent bar */}
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#2563eb] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl" />

                            {/* Corner watermark number */}
                            <span className="absolute top-4 right-5 text-[#2563eb]/10 font-black text-6xl select-none leading-none">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            {/* Icon */}
                            <span className="flex items-center justify-center w-13 h-13 bg-white border border-blue-200 rounded-xl text-[#2563eb] text-xl group-hover:bg-blue-100 group-hover:border-blue-300 transition-all duration-300 shadow-sm">
                                <i className={item.icon}></i>
                            </span>

                            {/* Text */}
                            <div className="flex flex-col gap-1.5">
                                <h3 className="font-bold text-xl text-[#0f172a] tracking-tight leading-snug">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-[#334155] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>

                        </div>
                    ))}
                </div>




            </div>
            <div className="absolute top-0 left-0 w-full h-32 
                            bg-linear-to-t from-transparent to-white">

            </div>
            <div className="absolute bottom-0 left-0 w-full h-32 
                            bg-linear-to-b from-transparent to-white">

            </div>

        </div>
    )
}

export default WhyChooseUs
