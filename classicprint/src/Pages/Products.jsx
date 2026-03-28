import React, { useState } from 'react';

const Products = () => {
    const products = [
        {
            id: 1,
            name: "Center Seal Pouches",
            description: "Center seal pouches, also known as pillow pouches, are widely used packaging solutions. Designed with a seal at the back center, they provide strong sealing, durability, and cost-effective packaging for various products.",
            accent: "#F59E0B",
            dot: "#FBBF24",
            image: "/pouches/center-seal-pouch.png"
        },
        {
            id: 2,
            name: "3 Side Seal Pouch",
            description: "The 3 side seal pouch is sealed on three sides with one open end for filling. It offers excellent protection against moisture, oxygen, and aroma loss, making it ideal for snacks, spices, powders, and dry products.",
            accent: "#B45309",
            dot: "#D97706",
            image: "/pouches/center-seal-pouch.png"
        },
        {
            id: 3,
            name: "Bottom Gusset Pouch",
            description: "The bottom gusset pouch features an expandable base that allows it to stand upright. It provides better visibility, storage, and protection, making it perfect for coffee, snacks, protein powders, and more.",
            accent: "#E11D48",
            dot: "#FB7185",
            image: "/pouches/center-seal-pouch.png"
        },
        {
            id: 4,
            name: "Spout Pouch",
            description: "Spout pouches are designed for liquid and semi-liquid products. With a leak-proof spout and flexible structure, they offer easy pouring, storage, and transportation for juices, sauces, oils, and more.",
            accent: "#7C3AED",
            dot: "#A78BFA",
            image: "/pouches/center-seal-pouch.png"
        },
        {
            id: 5,
            name: "Quad Seal Pouch",
            description: "Quad seal pouches have four sealed edges and a flat base, providing excellent strength and stability. They are ideal for bulk packaging like coffee, grains, pet food, and protein powders.",
            accent: "#059669",
            dot: "#34D399",
            image: "/pouches/center-seal-pouch.png"
        },
        {
            id: 6,
            name: "Stand-Up Zipper Pouch",
            description: "This pouch comes with a bottom gusset and a resealable zipper. It stands upright and keeps products fresh, making it perfect for snacks, dry fruits, and powders.",
            accent: "#2563EB",
            dot: "#60A5FA",
            image: "/pouches/center-seal-pouch.png"
        },
        {
            id: 7,
            name: "Flat Bottom Pouch",
            description: "Flat bottom pouches offer a strong base and multiple printable panels for branding. They provide excellent shelf presence and are ideal for premium products like coffee, cereals, and dry goods.",
            accent: "#DC2626",
            dot: "#F87171",
            image: "/pouches/center-seal-pouch.png"
        }
    ];

    const [hovered, setHovered] = useState(null);
    const [added, setAdded] = useState({});

    const handleAdd = (id) => {
        setAdded((prev) => ({ ...prev, [id]: true }));
        setTimeout(() => setAdded((prev) => ({ ...prev, [id]: false })), 1500);
    };

    const pouches = [
        {
            file: "/pouches/center-seal-pouch.png",
            title: "Center Seal Pouches",
            description: "Center seal pouches, also known as pillow pouches, are one of the most widely used packaging formats across industries. Designed with a seal running down the back center of the pouch, they offer excellent strength, durability, and cost-effectiveness."
        },
        {
            file: "/pouches/3-side-seal.png",
            title: "3 Side Seal Pouch",
            description: "The 3 Side Seal Pouch offers excellent protection, durability, and shelf appeal. Sealed on three sides with one open end for easy filling, it’s perfect for packing products like snacks, powders, spices, dry fruits, and more. This pouch ensures superior barrier properties against moisture, oxygen, and aroma loss — keeping your product fresh for longer. Available in a variety of materials, finishes, and sizes, it provides both cost-effective and premium packaging options."
        },
        {
            file: "/pouches/bottom-gusset.png",
            title: "Bottom Gusset",
            description: "The Bottom Gusset Pouch combines functionality with shelf appeal, making it a preferred choice for modern retail packaging. Its expandable bottom allows the pouch to stand upright once filled, offering excellent visibility and convenience. Designed for products like coffee, pet food, protein powders, snacks, and more — this pouch delivers strength, style and superior protection."
        },
        {
            file: "/pouches/spout-pouch.png",
            title: "Spout Pouch",
            description: "The Spout Pouch is a modern, convenient, and leak-proof packaging solution designed for liquid, semi-liquid, and paste products. With its reclosable spout and flexible structure, it offers easy pouring, storage, and transportation — all while reducing packaging waste compared to rigid containers. Ideal for juices, sauces, oils, detergents, and personal care products."
        },
        {
            file: "/pouches/quad-seal-pouch.png",
            title: "Quad Seal Pouch",
            description: "The Quad Seal Pouch is a premium packaging format known for its superior strength, structure, and shelf presence. With four side seals and a flat base, it offers excellent stability and maximized filling volume — making it perfect for bulk and heavy products like coffee, pet food, protein powders, grains, and more. Its crisp edges and defined panels provide an elegant look and ample space for branding."
        },
        {
            file: "/pouches/stand-up-zipper-pouch.png",
            title: "Stand-Up Zipper Pouch",
            description: "The Stand-Up Zipper Pouch is one of the most popular and versatile packaging solutions, offering both convenience and premium shelf appeal. Its bottom gusset allows the pouch to stand upright, while the resealable zipper ensures product freshness and repeated use. Ideal for packaging snacks, dry fruits, confectionery, powders, and pet food."
        },
        {
            file: "/pouches/flat-bottom.png",
            title: "Flat Bottom Pouch",
            description: "The Flat Bottom Pouch is a premium packaging solution that combines strength, functionality, and elegant design. With a stable flat base and five printable panels, it offers maximum shelf appeal and brand visibility. Its structure allows for greater filling volume and efficient stacking, making it ideal for products like coffee, pet food, cereals, protein powders, and dry goods."
        }
    ];

    return (
        <div className=" bg-[#f8f9fb] py-50 max-sm:py-30 max-sm:px-5 ">

            <div className="max-w-6xl mb-8 mx-auto text-center md:text-left">

                <p className="text-sm font-bold tracking-[0.15em] text-[#2563eb] uppercase mb-3">
                    Our Products
                </p>
                <h1 className="text-4xl md:text-5xl font-bold">
                    Flexible Packaging Pouches
                </h1>
                <p className="mt-4 text-slate-500 max-w-2xl text-lg leading-relaxed md:text-left text-center">
                    Explore high-quality packaging pouches designed for durability, protection, and strong shelf appeal.
                </p>
            </div>

            <div className="flex flex-col gap-20 max-w-6xl mx-auto mt-20">
                {
                    pouches.map((item, index) => (
                        <div key={index} className="flex justify-between items-center even:flex-row-reverse group cursor-pointer border-b border-primary-text pb-20 ">
                            <div className="relative">
                                <img
                                    src="/circle2.svg"
                                    className="scale-140 h-auto absolute bottom-0 left-0 z-0"
                                    alt=""
                                />

                                <img
                                    src={item.file}
                                    className="w-50 h-auto relative z-10 group-hover:-translate-y-5 transition duration-300"
                                    alt=""
                                />
                            </div>
                            <div className="flex flex-col gap-5 w-2/3">
                                <h3 className='font-bold text-primary-text text-5xl'>
                                    {item.title}
                                </h3>
                                <span className='font-medium text-secondary-text'>
                                    {item.description}
                                </span>
                            </div>
                        </div>
                    ))
                }


            </div>




        </div >
    );
};

export default Products;
