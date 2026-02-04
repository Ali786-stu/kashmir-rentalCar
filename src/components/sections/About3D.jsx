import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

const images = [
    "/images/hero8.jpeg",
    "/images/hero5.jpeg",
    "/images/slider3.jpeg",
    "/images/slider4.jpeg",
    "/images/slider5.jpeg",
];

const About3D = () => {
    return (
        <section id="about" className="py-20 bg-snow-white overflow-hidden relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-kashmir-blue">
                            Discover the <span className="text-meadow-green italic">Unseen</span> Beauty
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed font-light">
                            Welcome to <span className="font-semibold text-kashmir-blue">Kashmir Travels</span>. We are more than just a travel agency; we are your local companions in Paradise on Earth.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed font-light">
                            From the serene waters of Dal Lake to the snow-dusted peaks of Gulmarg, we curate experiences that linger in your heart forever. Our 3D itinerary planning ensures you see every angle of Kashmir before you even arrive.
                        </p>

                        <div className="flex gap-4 pt-4">
                            <div className="text-center px-6 py-3 bg-white shadow-lg rounded-lg border border-gray-100">
                                <span className="block text-3xl font-bold text-sunset-orange">5K+</span>
                                <span className="text-sm text-gray-500">Happy Travelers</span>
                            </div>
                            <div className="text-center px-6 py-3 bg-white shadow-lg rounded-lg border border-gray-100">
                                <span className="block text-3xl font-bold text-meadow-green">100%</span>
                                <span className="text-sm text-gray-500">Satisfaction</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* 3D Slider */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full max-w-lg mx-auto lg:max-w-full"
                    >
                        <Swiper
                            effect={'coverflow'}
                            grabCursor={true}
                            centeredSlides={true}
                            slidesPerView={'auto'}
                            coverflowEffect={{
                                rotate: 50,
                                stretch: 0,
                                depth: 100,
                                modifier: 1,
                                slideShadows: true,
                            }}
                            autoplay={{
                                delay: 2500,
                                disableOnInteraction: false,
                            }}
                            loop={true}
                            modules={[EffectCoverflow, Autoplay]}
                            className="w-full py-10"
                        >
                            {images.map((img, index) => (
                                <SwiperSlide key={index} className="!w-64 !h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                                    <img src={img} alt="Kashmir 3D" className="w-full h-full object-cover" />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About3D;
