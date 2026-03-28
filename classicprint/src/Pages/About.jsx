import React from 'react';
import { motion } from 'framer-motion';
import CTAContact from '../HomeComponents/CTAContact';

const About = () => {
    return (
        <div className="">

            {/* 1. Hero Section */}
            <div className="relative hero-bg py-24 px-5 text-center overflow-hidden">
                {/* <div className="absolute inset-0 bg-white/40 pointer-events-none"></div> */}
                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-4">
                    <p className="text-sm font-bold tracking-[0.15em] text-[#2563eb] uppercase mb-2">
                        Get to Know Us
                    </p>
                    <h1 className="text-4xl md:text-6xl font-black text-[#0f172a] leading-tight">
                        About Classic Print <span className="text-[#2563eb]">& Pack</span>
                    </h1>
                    <p className="text-lg md:text-xl font-medium text-slate-600 max-w-2xl mt-4">
                        We are passionate about bringing your brand's vision to life through premium custom packaging solutions that make a lasting impact.
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-32 
                            bg-linear-to-b from-transparent to-white">

                </div>
            </div>

            {/* 2. Our Story */}
            <div className="py-20 px-5 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-6"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a]">
                            Our Story
                        </h2>
                        <div className="h-1 w-20 bg-[#2563eb] rounded-full"></div>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            Classic Print & Pack started with a simple vision: to empower brands—whether big or small—with packaging that truly reflects their identity and quality. We realized that packaging is more than just a protective layer; it's the very first interaction your customer has with your product.
                        </p>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            Over the years, we have grown from a modest setup into a fully equipped modern production hub. Through continuous technological upgrades and a firm dedication to excellence, we have helped countless businesses elevate their market presence and build memorable unboxing experiences.
                        </p>
                    </motion.div>

                    {/* Visual representation instead of a plain image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 border border-white"
                    >
                        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-10 right-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl"></div>
                        <div className="z-10 text-center flex flex-col items-center gap-4">
                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg text-[#2563eb] text-3xl">
                                <i className="bi bi-box-seam"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-[#1e3a8a]">Decades of Excellence</h3>
                            <p className="text-slate-500 font-medium">Delivering Quality Worldwide</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* 3. What Makes Us Different */}
            <div className="py-20 px-5 bg-white">
                <div className="max-w-6xl mx-auto flex flex-col items-center">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4">
                            What Makes Us Different
                        </h2>
                        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                            We don't just print boxes. We engineer packaging solutions that drive growth, prioritize quality, and simplify your supply chain.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
                        {[
                            {
                                title: "Uncompromising Quality",
                                desc: "Every product undergoes rigorous multi-stage quality checks to ensure flawless colors and durable materials.",
                                icon: "bi-award"
                            },
                            {
                                title: "Ultimate Flexibility",
                                desc: "Low MOQs and full customization freedom. We tailor every detail from dimensions to special finishing.",
                                icon: "bi-sliders"
                            },
                            {
                                title: "Deep Industry Insight",
                                desc: "Years of understanding market trends allow us to recommend packaging that performs best in your specific sector.",
                                icon: "bi-lightbulb"
                            },
                            {
                                title: "Long-Term Partnerships",
                                desc: "We are invested in your success. We build relationships centered around trust, transparency, and reliability.",
                                icon: "bi-people"
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="bg-[#f8f9fb] p-8 rounded-2xl border border-blue-50 hover:shadow-xl hover:shadow-blue-200/40 hover:-translate-y-2 transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-[#2563eb] text-2xl mb-6 group-hover:bg-[#2563eb] group-hover:text-white transition-colors duration-300">
                                    <i className={`bi ${feature.icon}`}></i>
                                </div>
                                <h3 className="text-xl font-bold text-[#1e3a8a] mb-3">{feature.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 4. Our Process */}
            <div className="py-24 px-5 max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4">
                        Our Process
                    </h2>
                    <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                        A streamlined, five-step workflow ensuring perfect execution from your initial idea to the final unboxing.
                    </p>
                </div>

                <div className="relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden lg:block absolute top-[45px] left-0 w-full h-1 bg-blue-100 rounded-full"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10 w-full">
                        {[
                            { step: "01", title: "Requirement", desc: "Understanding your vision, dimensions, and material choices." },
                            { step: "02", title: "Design", desc: "Crafting artwork and preparing technical mockups for approval." },
                            { step: "03", title: "Production", desc: "High-precision printing, die-cutting, and finishing." },
                            { step: "04", title: "Quality Check", desc: "Strict manual and automated inspection of final prints." },
                            { step: "05", title: "Delivery", desc: "Secure packaging and prompt dispatch to your location." }
                        ].map((process, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                className="flex flex-col items-center text-center relative group"
                            >
                                <div className="w-24 h-24 rounded-full bg-white border-4 border-blue-50 flex items-center justify-center mb-6 shadow-md group-hover:border-[#2563eb] transition-colors duration-300 z-10 relative">
                                    <span className="text-2xl font-black text-[#2563eb]">{process.step}</span>
                                </div>
                                <h3 className="text-lg font-bold text-[#1e3a8a] mb-2">{process.title}</h3>
                                <p className="text-sm text-slate-500">{process.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 5. Our Commitment */}
            <div className="py-20 px-5 bg-[#1e3a8a] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/30 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <i className="bi bi-star-fill text-[#60a5fa] text-4xl mb-6 inline-block"></i>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Commitment</h2>
                    <p className="text-lg md:text-xl text-blue-100 leading-relaxed font-medium">
                        "We are relentlessly committed to delivering unparalleled reliability, unwavering consistency, and absolute customer satisfaction. When you partner with us, you are choosing a team that cares as much about your product as you do."
                    </p>
                </div>
            </div>

            {/* 6. Simple CTA */}
            <CTAContact />

        </div>
    );
};

export default About;
