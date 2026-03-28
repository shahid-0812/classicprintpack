import React from 'react'

const Footer = () => {
    const year = new Date().getFullYear();

    const links = [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '/about' },
        { label: 'Industry We Serve', href: '/services' },
        { label: 'Products', href: '/products' },
        { label: 'Contact', href: '/contact' },
    ];

    const socials = [
        { icon: 'bi-instagram', href: '#' },
        { icon: 'bi-whatsapp', href: '#' },
        { icon: 'bi-facebook', href: '#' },
    ];

    return (
        <div className="flex flex-col">
            <footer className="bg-primary-text">
                {/* Top accent line */}

                <div className="max-w-6xl mx-auto w-full px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 text-white">

                    {/* Brand */}
                    <div className="flex flex-col gap-4 md:col-span-1">
                        <img src="/classiclogo1.svg" className="w-48 h-auto" alt="logo" />
                        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                            Delivering precision print solutions with quality that speaks for itself.
                        </p>
                        <span className="text-white font-bold tracking-widest text-xs uppercase border-l-2 border-white pl-3">
                            Print your vision.
                        </span>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-5">
                        <span className="font-bold text-xs uppercase tracking-widest text-white">Quick Links</span>
                        <nav className="flex flex-col gap-2">
                            {links.map(({ label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    className="group flex items-center gap-2 text-white hover:text-white text-sm font-medium transition-colors duration-200"
                                >
                                    <span className="w-0 group-hover:w-4 h-px bg-white transition-all duration-300 ease-out" />
                                    {label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col gap-5">
                        <span className="font-bold text-xs uppercase tracking-widest text-white">Contact Us</span>
                        <div className="flex flex-col gap-4">
                            <a
                                href="tel:+919974114848"
                                className="group flex items-start gap-3 text-white hover:text-white transition-colors duration-200"
                            >
                                <div className="mt-0.5 w-8 h-8 rounded-md bg-white/10 group-hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors duration-200">
                                    <i className="bi bi-telephone-fill text-sm" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white text-xs uppercase tracking-wider mb-0.5">Phone</span>
                                    <span className="text-sm font-semibold">+91 9974114848</span>
                                </div>
                            </a>
                            <a
                                href="mailto:classic.printnpack@gmail.com"
                                className="group flex items-start gap-3 text-white hover:text-white transition-colors duration-200"
                            >
                                <div className="mt-0.5 w-8 h-8 rounded-md bg-white/10 group-hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors duration-200">
                                    <i className="bi bi-envelope-fill text-sm" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white text-xs uppercase tracking-wider mb-0.5">Email</span>
                                    <span className="text-sm font-semibold break-all whitespace-nowrap">classic.printnpack@gmail.com</span>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Social */}
                    <div className="flex flex-col gap-5">
                        <span className="font-bold text-xs uppercase tracking-widest text-white">Follow Us</span>
                        <div className="flex flex-col gap-3">
                            {socials.map(({ icon, href }) => {
                                const labels = { 'bi-instagram': 'Instagram', 'bi-whatsapp': 'WhatsApp', 'bi-facebook': 'Facebook' };
                                return (
                                    <a
                                        key={icon}
                                        href={href}
                                        className="group flex items-center gap-3 text-white hover:text-white transition-colors duration-200"
                                    >
                                        <div className="w-9 h-9 rounded-lg border border-white/20 group-hover:border-white/60 group-hover:bg-white/10 flex items-center justify-center transition-all duration-200">
                                            <i className={`bi ${icon} text-base`} />
                                        </div>
                                        <span className="text-sm font-medium">{labels[icon]}</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="max-w-6xl mx-auto px-6">
                    <div className="h-px w-full bg-white/10" />
                </div>

                {/* Bottom bar */}
                <div className="max-w-6xl mx-auto w-full px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <span className="text-white text-xs">© {year} Classic Print & Pack. All Rights Reserved.</span>
                    <span className="text-white text-xs">
                        Developed by{' '}
                        <span className="text-white/80 font-semibold hover:text-white cursor-pointer transition-colors duration-200">
                            Shahid
                        </span>
                    </span>
                </div>
            </footer>
        </div>
    );
};

export default Footer;