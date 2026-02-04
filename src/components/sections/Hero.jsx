import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import DualSlideButton from '../common/DualSlideButton';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';

const slides = [
    {
        id: 1,
        image: "/images/hero1.jpg",
        title: "Dal Lake Shikara",
        heading: "The Jewel in Kashmir's Crown",
        subheading: "Live the houseboat dream on the serene waters of Dal Lake."
    },
    {
        id: 2,
        image: "/images/hero2.jpg",
        title: "Gulmarg Snow Peaks",
        heading: "India's Winter Wonderland",
        subheading: "World's highest gondola ride & premier skiing destination."
    },
    {
        id: 3,
        image: "/images/hero3.jpeg",
        title: "Sonmarg Meadows",
        heading: "Sonmarg: The Meadow of Gold",
        subheading: "where thundering rivers meet endless green glaciers."
    },
    {
        id: 4,
        image: "/images/hero4.png",
        title: "Pahalgam Riverside",
        heading: "Pahalgam: Valley of Shepherds",
        subheading: "Lush valleys, Lidder river, and pure tranquility."
    },
    {
        id: 5,
        image: "/images/hero6.jpeg",
        title: "Mughal Gardens",
        heading: "Royal Gardens of Splendor",
        subheading: "Walk through history in the majestic Nishat and Shalimar Bagh."
    },
    {
        id: 6,
        image: "/images/hero7.jpeg",
        title: "Great Lakes Trek",
        heading: "Untouched Wilderness",
        subheading: "Trek to the hidden high-altitude lakes of the Himalayas."
    },
    {
        id: 7,
        image: "/images/hero10.jpeg",
        title: "Winter Sports",
        heading: "Adrenaline on Ice",
        subheading: "Experience world-class skiing on the slopes of Gulmarg."
    },
    {
        id: 8,
        image: "/images/hero13.jpeg",
        title: "Spring Bloom",
        heading: "Colors of Paradise",
        subheading: "Witness the breathtaking bloom of Asia's largest Tulip Garden."
    },
    {
        id: 9,
        image: "/images/hero21.jpeg",
        title: "Journey Into Paradise",
        heading: "Colors of Paradise",
        subheading: "Explore untouched valleys, crystal rivers and majestic Himalayan views with our trusted Kashmir tours."
    },
];

const Hero = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="relative h-screen w-full overflow-hidden">
            <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                speed={1500}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                loop={true}
                className="h-full w-full"
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div className="relative h-full w-full overflow-hidden">
                            {/* Ken Burns Effect Image */}
                            <motion.img
                                src={slide.image}
                                alt={slide.title}
                                initial={{ scale: 1 }}
                                animate={{ scale: 1.15 }}
                                transition={{ duration: 8, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
                                className="h-full w-full object-cover"
                            />
                            {/* Cinema Overlay */}
                            <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-kashmir-blue/90 via-transparent to-black/30" />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Hero Content Layer */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">

                {/* Dynamic Text Area */}
                <div className="h-40 md:h-56 flex flex-col justify-center items-center overflow-hidden w-full max-w-5xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="flex flex-col items-center"
                        >
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-4 leading-tight drop-shadow-lg">
                                {slides[activeIndex].heading}
                            </h1>
                            <p className="text-lg md:text-2xl text-gray-200 font-poppins font-light tracking-wide max-w-2xl">
                                {slides[activeIndex].subheading}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Fixed CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="flex flex-col md:flex-row gap-6 justify-center items-center mt-8"
                >
                    <a href="tel:+919999999999">
                        <DualSlideButton
                            text="Call Now – Instant Booking"
                            icon={<FaPhoneAlt />}
                            variant="primary"
                            className="shadow-lg shadow-orange-500/30"
                        />
                    </a>

                    <a
                        href="https://wa.me/919999999999?text=Assalamualaikum,%20mujhe%20Kashmir%20tour%20ke%20bare%20me%20detail%20chahiye."
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <DualSlideButton
                            text="WhatsApp Chat"
                            icon={<FaWhatsapp />}
                            variant="secondary"
                            className="!bg-meadow-green !border-meadow-green shadow-lg shadow-green-500/30"
                        />
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <span className="text-xs uppercase tracking-widest opacity-70">Scroll Down</span>
                <div className="w-[1px] h-8 bg-white/50"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
