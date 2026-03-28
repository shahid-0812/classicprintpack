import React from 'react'
import Headings from '../Components/Headings'

const OurProcess = () => {
    return (
        <div className=' relative flex flex-col'>
            <div className='flex flex-col items-center justify-center gap-5  py-30 max-w-6xl mx-auto w-full'>
                <div className="flex flex-col items-center justify-center">
                    <Headings
                        heading='Simple & Smooth Packaging'
                        subhead='Process'
                        subtext='We make packaging easy and stress-free. Just share your requirement, and we handle the rest.'

                    />
                </div>

                <div className="relative w-full flex items-center px-8 py-16 overflow-hidden">


                    <div className="absolute top-4 left-1/4 w-40 h-40 rounded-full bg-blue-100/60 blur-2xl pointer-events-none" />
                    <div className="absolute bottom-4 right-1/4 w-40 h-40 rounded-full bg-indigo-100/60 blur-2xl pointer-events-none" />


                    <div className="z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                        {[
                            { step: "01", title: "Share Your Requirement", desc: "Tell us product type, size, quantity, and design idea.", icon: "fa-solid fa-clipboard-list" },
                            { step: "02", title: "Design & Approval", desc: "We prepare artwork and send mockup for approval.", icon: "fa-solid fa-pen-ruler" },
                            { step: "03", title: "Printing & Production", desc: "Digital or flexo printing as per your requirement.", icon: "fa-solid fa-print" },
                            { step: "04", title: "Safe Delivery", desc: "Your packaging delivered safely to your location.", icon: "fa-solid fa-truck" },
                        ].map((item, index) => (
                            <div key={index} className="group flex flex-col items-center text-center gap-5  cursor-pointer">


                                <div className="relative flex items-center justify-center">




                                    <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 border-blue-300 shadow-lg shadow-blue-200/70 group-hover:border-[#2563eb] group-hover:shadow-blue-400/40 group-hover:-translate-y-1 transition-all duration-300 z-10">
                                        <i className={`${item.icon} text-[#2563eb] text-2xl group-hover:scale-110 transition-transform duration-300`}></i>
                                    </div>

                                    {/* Step badge */}
                                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#1e3a8a] text-white text-[10px] font-black flex items-center justify-center shadow-md z-20 border-2 border-white">
                                        {item.step}
                                    </span>
                                </div>

                                {/* Card */}
                                <div className="flex flex-col gap-1.5 bg-blue-50/80 border border-blue-100 group-hover:border-blue-300 group-hover:shadow-md group-hover:shadow-blue-100 rounded-2xl px-4 py-4 transition-all duration-300 w-full">
                                    {/* Top accent */}

                                    <h3 className="font-bold text-[#2563eb] text-lg tracking-tight leading-snug">
                                        {item.title}
                                    </h3>
                                    <p className="text-[#334155] text-sm font-semibold leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>




            </div>
            <div className="absolute top-0 left-0 w-full h-32 
                            bg-linear-to-t from-transparent to-white">

            </div>

        </div>
    )
}

export default OurProcess
