import React, { useEffect, useState } from 'react'
import {  Link, NavLink } from 'react-router-dom'
const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
            const scrollPercent = (scrollY / scrollHeight) * 100

            if (scrollPercent > 1) {
                setScrolled(true)
            } else {
                setScrolled(false)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])
    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 
  ${scrolled
                    ? ""
                    : "bg-transparent"
                }`}
        >
            <div className='max-w-6xl mx-auto w-full flex items-center justify-around py-7 max-lg:py-4 max-lg:justify-between max-lg:px-5 max-lg:m-0 m-5 backdrop-blur-lg bg-white/60 shadow-2xl shadow-white/30  rounded-full max-lg:rounded-none'>
                <img src="/classiclogo.svg" className='w-60 h-auto items-end max-lg:w-30' alt="logo" />
                <div className="flex items-center gap-8 font-semibold text-[#1e40af] max-lg:hidden ">
                    <NavLink to="/" className='hover:text-[#2563eb] transition-all duration-300 text-shadow-2xs hover:translate-y-0.5 active:scale-85'>Home</NavLink>
                    <NavLink to="/about" className='hover:text-[#2563eb] transition duration-300'>About</NavLink>
                    <NavLink to="/services" className='hover:text-[#2563eb] transition duration-300'>Industries We Serve</NavLink>
                    <NavLink to="/products" className='hover:text-[#2563eb] transition duration-300'>Products</NavLink>
                    <NavLink to="/contact" className='hover:text-[#2563eb] transition duration-300'>Contact</NavLink>
                </div>
                <span
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="cursor-pointer w-10 h-10 items-center justify-center rounded-lg border border-blue-100 bg-white shadow-sm hover:shadow-md hover:border-blue-300 hover:bg-blue-50 active:scale-95 transition-all duration-200 max-lg:flex hidden"
                >
                    <i className="bi bi-list text-[#2563eb] text-xl leading-none"></i>
                </span>
            </div>

            {menuOpen && (
                <div
                    onClick={() => setMenuOpen(false)}
                    className="fixed inset-0 bg-black/30 z-40"
                ></div>
            )}
            <div
                className={`fixed top-0 left-0 h-full w-full max-w-xl  bg-white shadow-lg transform transition-transform duration-300 z-500
                ${menuOpen ? "translate-x-0" : "-translate-x-full"} lg:hidden`}
            >
                <div className="flex flex-col h-full relative gap-5 p-6">
                    <div className="flex justify-between items-center ">
                        <img src="/classiclogo.svg" alt="logo" className='h-8' />

                        <i
                            onClick={() => setMenuOpen(false)}
                            className="bi bi-x-lg self-end text-3xl cursor-pointer"
                        ></i>
                    </div>

                    <div className="flex flex-col  uppercase text-sm  font-semibold text-[#1e40af]">
                        <Link to="/" onClick={() => setMenuOpen(false)} className="border-b border-[#e2e2e2] py-4 ">Home</Link>
                        <Link to="/about" onClick={() => setMenuOpen(false)} className="border-b border-[#e2e2e2] py-4 ">About</Link>
                        <Link to="/services" onClick={() => setMenuOpen(false)} className="border-b border-[#e2e2e2] py-4 ">Industries We Serve</Link>
                        <Link to="/products" onClick={() => setMenuOpen(false)} className="border-b border-[#e2e2e2] py-4 ">Products</Link>
                        <Link to="/contact" onClick={() => setMenuOpen(false)} className="border-b border-[#e2e2e2] py-4 ">Contact</Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
