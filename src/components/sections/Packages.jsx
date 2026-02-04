import { motion } from 'framer-motion';
import { PiClock, PiCheckCircle, PiCurrencyInr } from 'react-icons/pi';
import GlassCard from '../common/GlassCard';
import DualSlideButton from '../common/DualSlideButton';

const packages = [
    {
        id: 1,
        title: "Magical Kashmir Couple",
        duration: "5 Nights / 6 Days",
        price: "15,500",
        image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?q=80&w=2940&auto=format&fit=crop",
        features: ["Houseboat Stay", "Mughal Gardens", "Gulmarg Gondola", "Candle Light Dinner"]
    },
    {
        id: 2,
        title: "Complete Kashmir Family",
        duration: "6 Nights / 7 Days",
        price: "18,999",
        image: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=2940&auto=format&fit=crop",
        features: ["Srinagar Sightseeing", "Pahalgam Valley", "Sonmarg Day Trip", "AC Transport"]
    },
    {
        id: 3,
        title: "Gurez Valley Adventure",
        duration: "4 Nights / 5 Days",
        price: "12,500",
        image: "https://images.unsplash.com/photo-1626621341476-3b37d57507c5?q=80&w=2940&auto=format&fit=crop",
        features: ["Offbeat Travel", "Camping", "River Rafting", "Bonfire Night"]
    }
];

const Packages = () => {
    return (
        <section id="packages" className="py-20 relative bg-snow-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-playfair font-bold text-kashmir-blue mb-4"
                    >
                        Popular Packages
                    </motion.h2>
                    <div className="h-1 w-24 bg-meadow-green mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={pkg.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <GlassCard className="!p-0 overflow-hidden h-full flex flex-col group bg-white shadow-xl !border-gray-200">
                                <div className="relative h-64 overflow-hidden">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                                    <img
                                        src={pkg.image}
                                        alt={pkg.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-kashmir-blue flex items-center gap-1 shadow-md">
                                        <PiClock className="text-meadow-green" /> {pkg.duration}
                                    </div>
                                </div>

                                <div className="p-6 flex-grow flex flex-col">
                                    <h3 className="text-2xl font-playfair font-bold text-kashmir-blue mb-2 group-hover:text-sunset-orange transition-colors">
                                        {pkg.title}
                                    </h3>
                                    <div className="flex items-end gap-1 mb-4">
                                        <span className="text-sm text-gray-500 mb-1">Starts at</span>
                                        <span className="text-2xl font-bold text-meadow-green flex items-center">
                                            <PiCurrencyInr />{pkg.price}
                                        </span>
                                        <span className="text-sm text-gray-400 mb-1">/person</span>
                                    </div>

                                    <ul className="space-y-2 mb-6 flex-grow">
                                        {pkg.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                                                <PiCheckCircle className="text-meadow-green" /> {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <DualSlideButton
                                        text="Get Quote"
                                        variant="primary"
                                        className="w-full justify-center !py-2"
                                        onClick={() => window.open(`https://wa.me/919999999999?text=I'm interested in ${pkg.title}`, '_blank')}
                                    />
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Packages;
