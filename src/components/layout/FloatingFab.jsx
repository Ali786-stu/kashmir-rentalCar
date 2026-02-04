import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaArrowUp } from 'react-icons/fa';

const FloatingFab = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-center">
            {/* Scroll to Top */}
            <AnimatePresence>
                {visible && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        onClick={scrollToTop}
                        className="w-10 h-10 bg-gray-600 hover:bg-gray-800 text-white rounded-full shadow-lg flex items-center justify-center transition-all"
                    >
                        <FaArrowUp />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* WhatsApp */}
            <motion.a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 bg-meadow-green text-white rounded-full shadow-lg flex items-center justify-center hover:shadow-green-500/50 transition-all"
            >
                <FaWhatsapp className="text-2xl" />
            </motion.a>

            {/* Call */}
            <motion.a
                href="tel:+919999999999"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 bg-sunset-orange text-white rounded-full shadow-lg flex items-center justify-center hover:shadow-orange-500/50 transition-all"
            >
                <FaPhoneAlt className="text-xl" />
            </motion.a>
        </div>
    );
};

export default FloatingFab;
