import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";

const Contact = () => {
    const form = useRef();
    const [packagingType, setPackagingType] = useState("");
    const [loading, setLoading] = useState(false);
    const contactData = [
        {
            icon: "bi-geo-alt-fill",
            title: "Visit Us",
            text: "5/2, Rahil Park-2, Near Faruk e aazam School, Fatehwadi",
        },
        {
            icon: "bi-telephone-fill",
            title: "Call Us",
            text: "+91 7621068720",
        },
        {
            icon: "bi-envelope-fill",
            title: "Email Us",
            text: "sales@classicprintandpack.com",
        },
    ];
    const sendEmail = (e) => {
        e.preventDefault();

        setLoading(true);

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )
            .then(
                () => {
                    toast.success("Message sent successfully");
                    form.current.reset();       // reset form
                    setPackagingType("");       // reset packaging
                    setLoading(false);
                },
                (error) => {
                    console.log(error);
                    toast.error("Failed to send message");
                    setLoading(false);
                }
            );
    };
    return (
        <div className='bg-[#fafafa]     flex flex-col'>
            <Toaster position="top-right" />
            <div className='flex flex-col items-center justify-center gap-10 py-20 max-w-6xl mx-auto w-full'>
                <div className="flex flex-col items-center gap-3">
                    <span className='bgbg-primary-text w-fit text-white px-6 py-3 rounded-full font-semibold'>Contact Us</span>
                    <h2 className='text-5xl font-bold leading-16 max-w-150 '>Let’s Start Your
                        Project
                    </h2>
                </div>
                <div className="flex w-full flex-col items-stretch gap-10">
                    <div className="flex  items-stretch gap-6  ">
                        {contactData.map((item, index) => (
                            <div
                                key={index}
                                className="group relative flex flex-col items-start gap-4 p-8 cursor-pointer bg-white border border-gray-100 rounded-3xl overflow-hidden flex-1 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60"
                            >
                                <div className="absolute inset-0 bg-linear-to-br from-blue-50/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                <div className="relative z-10 flex items-center justify-center w-14 h-14 bg-blue-50 group-hover:bg-blue-100 rounded-2xl transition-colors duration-300">
                                    <i className={`bi ${item.icon} text-primary-text text-2xl`}></i>
                                </div>
                                <div className="relative z-10 flex flex-col gap-1">
                                    <span className="text-xs font-semibold uppercase tracking-widest text-primary-text">
                                        {item.title}
                                    </span>
                                    <p className="text-lg font-semibold text-gray-800 leading-snug">
                                        {item.text}
                                    </p>
                                </div>

                                <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-linear-to-r from-blue-400 to-blue-600 group-hover:w-full transition-all duration-500 rounded-full" />
                            </div>
                        ))}
                    </div>
                    <form ref={form} onSubmit={sendEmail}>
                        <div className="flex flex-col gap-5  items-center">
                            <div className="w-full  mx-auto bg-white rounded-3xl shadow-xl shadow-blue-100/50 border border-gray-100 p-10">
                                <div className="pb-5 border-b border-[#e5e5e5]">
                                    <h2 className="text-3xl font-bold text-primary-text">Contact Us</h2>
                                    <p className="text-gray-400 mt-1 text-sm">Fill in the details below and we'll get back to you shortly.</p>
                                </div>
                                <div className="flex flex-col pt-5 gap-5">
                                    <h2 className="text-xl font-bold text-primary-text">Your Details</h2>
                                    <div className="flex items-center gap-5">
                                        <div className="flex flex-col gap-1.5 flex-1">
                                            <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Company Name</label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-primary-text transition"
                                                name='company_name'
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1.5 flex-1">
                                            <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Product Name</label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-primary-text transition"
                                                name="product_name"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-5">
                                        <div className="flex flex-col gap-1.5 flex-1">
                                            <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-primary-text transition"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1.5 flex-1">
                                            <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Phone Number</label>
                                            <input
                                                type="tel"
                                                name="contact"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-primary-text transition"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-5">
                                        <h2 className="text-xl font-bold text-primary-text">Product Details</h2>

                                        <div className="flex items-center gap-5">
                                            <div className="flex flex-col gap-1.5 flex-1">
                                                <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Quantity </label>
                                                <input
                                                    type="number"
                                                    name="quantity"
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-primary-text transition"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-1.5 flex-1">
                                                <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Width</label>
                                                <input
                                                    type="number"
                                                    name="width"
                                                    placeholder="(mm)"
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-primary-text transition"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-1.5 flex-1">
                                                <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Height</label>
                                                <input
                                                    type="number"
                                                    name="height"
                                                    placeholder="(mm)"
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-primary-text transition"
                                                />
                                            </div>

                                        </div>



                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Packaging Type</label>
                                            <div className="flex flex-row gap-3">
                                                {["Box", "Pouch", "Zipper"].map((type) => {
                                                    const isSelected = packagingType === type;
                                                    return (
                                                        <div
                                                            key={type}
                                                            onClick={() => setPackagingType(type)}
                                                            className={`group flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${isSelected ? "border-primary-text bg-blue-50" : "border-gray-200 bg-gray-50 hover:border-primary-text hover:bg-blue-50"
                                                                }`}
                                                        >
                                                            <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? "border-primary-text" : "border-gray-300 group-hover:border-primary-text"
                                                                }`}>
                                                                <span className={`w-2 h-2 rounded-full transition ${isSelected ? "bg-primary-text" : "bg-transparent group-hover:bg-blue-200"
                                                                    }`} />
                                                            </span>
                                                            <span className={`text-sm font-medium ${isSelected ? "text-blue-700" : "text-gray-500 group-hover:text-blue-700"
                                                                }`}>{type}</span>
                                                        </div>
                                                    );
                                                })}
                                                <input type="hidden" name="type" value={packagingType} />
                                            </div>
                                        </div>


                                        <div className="flex flex-col gap-1.5">
                                            <label className="text-xs font-semibold uppercase tracking-widest text-secondary-text">Message</label>
                                            <textarea
                                                rows={4}
                                                name="note"
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-primary-text transition resize-none"
                                            />
                                        </div>

                                    </div>
                                    <button disabled={loading} type="submit" className={`rounded-xl px-6 py-3 text-sm font-semibold text-white bg-primary-text inner-shadow cursor-pointer active:scale-85 transition duration-100 ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-primary-text"}`}>{loading ? "Sending..." : "Send"}</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div >



            </div >


        </div >
    )
}

export default Contact
