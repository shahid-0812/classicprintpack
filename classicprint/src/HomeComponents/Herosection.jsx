import React from 'react'
import ProductCarousel from './ProductCarousel'
const Herosection = () => {
    return (
        <div className='hero-bg relative max-sm:px-5 overflow-hidden'>
            <div className="flex flex-col items-center justify-center h-250 gap-5 max-w-6xl mx-auto w-full max-sm:h-200">
                <h1 className='text-5xl font-black text-center max-w-200 max-lg:text-4xl max-sm:text-2xl max-sm:max-w-150'>
                    Print Smart & Launch Fast,

                    with <span class="text-primary-text">Digital Packaging</span>
                </h1>
                <p className='text-center max-lg:text-sm font-medium text-[#334155] max-w-180'>Premium custom pouches, boxes, and labels with cylinder and without cylinder, Digital & Flexo Printing,
                    Low minimum orders, fast delivery, and eco-friendly options for growing brands.</p>
                <div className='w-220 max-lg:w-200 max-sm:w-150'>
                    <ProductCarousel />
                </div>

                <div className="flex items-center gap-5">
                    <button className='rounded-full px-6 py-3 text-sm font-semibold text-white bg-primary-text inner-shadow cursor-pointer active:scale-85 transition duration-100'>Get a free Quote</button>
                    <button className='font-semibold t text-sm flex items-center gap-2 hover:text-primary-text transition duration-300 cursor-pointer active:scale-85'>
                        <span>Explore Services</span>
                        <i className="bi bi-arrow-return-right"></i>
                    </button>
                </div>

            </div>
            <div className="absolute bottom-0 left-0 w-full h-32 
                            bg-linear-to-b from-transparent to-white">

            </div>
        </div>
    )
}

export default Herosection
