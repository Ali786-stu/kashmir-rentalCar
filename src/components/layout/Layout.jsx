import { useState, useEffect } from 'react';
import DualSlideButton from '../common/DualSlideButton';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isHome = location.pathname === '/';

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-dark py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold font-playfair text-white tracking-wider">
                    Kashmir<span className="text-meadow-green">Travels</span>
                </Link>

                <div className="hidden md:flex gap-8 text-white/90 font-medium">
                    <Link to="/" className="hover:text-sunset-orange transition-colors">Home</Link>
                    <Link to="/gallery" className="hover:text-sunset-orange transition-colors">Gallery</Link>
                    {isHome ? (
                        <>
                            <a href="#about" className="hover:text-sunset-orange transition-colors">About</a>
                            <a href="#contact" className="hover:text-sunset-orange transition-colors">Contact</a>
                        </>
                    ) : (
                        <>
                            <Link to="/#about" className="hover:text-sunset-orange transition-colors">About</Link>
                            <Link to="/#contact" className="hover:text-sunset-orange transition-colors">Contact</Link>
                        </>
                    )}
                </div>

                <div className="flex gap-4">
                    <DualSlideButton
                        text="Book Now"
                        variant="primary"
                        className="hidden md:block !py-2 !px-6 text-sm"
                    />
                </div>
            </div>
        </nav>
    );
};

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-snow-white">
            <Navbar />
            <main>
                {children}
            </main>
            <footer className="bg-kashmir-blue text-white py-12">
                <div className="container mx-auto px-6 text-center">
                    <p className="opacity-60">© 2026 Kashmir Travels. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
