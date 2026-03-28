import React from 'react';
import { Link } from 'react-router-dom';

const CTAContact = () => {
    return (
        <div className="relative py-20 px-5 overflow-hidden">
            <div className="max-w-6xl mx-auto w-full">
                <div className="relative rounded-3xl overflow-hidden bg-blue-800 text-white p-10 md:p-16 flex flex-col items-center justify-center text-center">

                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-400/20 rounded-full blur-2xl pointer-events-none"></div>

                    <h2 className="text-3xl md:text-5xl font-black mb-5 z-10 leading-tight">
                        Ready to Start Your Packaging Project?
                    </h2>
                    <p className="text-blue-100 font-medium mb-8 max-w-2xl z-10 text-sm md:text-base">
                        Get in touch with our expert team today. We provide premium, custom packaging solutions with low minimums and fast turnarounds to help your brand stand out.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 z-10">
                        <Link
                            to="/contact"
                            className="bg-white text-[#193cb8] hover:bg-gray-100 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 shadow-lg active:scale-95 flex items-center gap-2"
                        >
                            <span>Contact Us Today</span>
                            <i className="bi bi-arrow-right"></i>
                        </Link>
                        <Link
                            to="/products"
                            className="border-2 border-white/30 hover:bg-white/10 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 active:scale-95 text-white flex items-center gap-2"
                        >
                            <span>Explore Products</span>
                            <i className="bi bi-box-seam"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CTAContact;
