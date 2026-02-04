import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaSearchPlus } from 'react-icons/fa';

const galleryImages = [
    { id: 1, src: "/gallery/1.jpeg", alt: "Kashmir Beauty 1" },
    { id: 2, src: "/gallery/2.jpeg", alt: "Kashmir Beauty 2" },
    { id: 3, src: "/gallery/3.jpeg", alt: "Kashmir Beauty 3" },
    { id: 4, src: "/gallery/4.jpeg", alt: "Kashmir Beauty 4" },
    { id: 5, src: "/gallery/5.jpeg", alt: "Kashmir Beauty 5" },
    { id: 6, src: "/gallery/6.jpeg", alt: "Kashmir Beauty 6" },
    { id: 7, src: "/gallery/7.jpeg", alt: "Kashmir Beauty 7" },
    { id: 8, src: "/gallery/8.jpeg", alt: "Kashmir Beauty 8" },
    { id: 9, src: "/gallery/9.jpeg", alt: "Kashmir Beauty 9" },
    { id: 10, src: "/gallery/10.jpeg", alt: "Kashmir Beauty 10" },
    { id: 11, src: "/gallery/11.jpeg", alt: "Kashmir Beauty 11" },
];

const Gallery = () => {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <section id="gallery" className="py-20 bg-gradient-to-b from-slate-900 to-kashmir-blue text-white relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-playfair font-bold mb-4"
                    >
                        Captured <span className="text-sunset-orange">Moments</span>
                    </motion.h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
                        A glimpse into the soul of Kashmir through our lens.
                    </p>
                </div>

                {/* Masonry-style Grid */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                    {galleryImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="break-inside-avoid relative group cursor-pointer rounded-2xl overflow-hidden"
                            onClick={() => setSelectedId(image.id)}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
                                loading="lazy"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <FaSearchPlus className="text-white text-3xl opacity-80" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
                        onClick={() => setSelectedId(null)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-white text-4xl transition-colors z-50"
                            onClick={() => setSelectedId(null)}
                        >
                            <FaTimes />
                        </button>

                        <motion.img
                            layoutId={selectedId}
                            src={galleryImages.find(img => img.id === selectedId)?.src}
                            alt="Full View"
                            className="max-h-[90vh] max-w-[95vw] rounded-lg shadow-2xl object-contain"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
