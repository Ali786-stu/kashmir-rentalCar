import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaCarSide, FaCamera } from 'react-icons/fa';

const locations = [
    {
        id: 'srinagar',
        name: 'Srinagar',
        top: '40%',
        left: '30%',
        distance: '0 km (Base)',
        desc: 'The summer capital. Famous for Dal Lake and Mughal Gardens.',
        image: '/images/hero1.jpg'
    },
    {
        id: 'gulmarg',
        name: 'Gulmarg',
        top: '25%',
        left: '20%',
        distance: '50 km from Srinagar',
        desc: 'Skiing paradise and world\'s highest gondola.',
        image: '/images/hero2.jpg'
    },
    {
        id: 'pahalgam',
        name: 'Pahalgam',
        top: '60%',
        left: '60%',
        distance: '90 km from Srinagar',
        desc: 'Valley of Shepherds. Betaab Valley & Lidder River.',
        image: '/images/hero4.png'
    },
    {
        id: 'sonmarg',
        name: 'Sonmarg',
        top: '20%',
        left: '55%',
        distance: '80 km from Srinagar',
        desc: 'Meadow of Gold. Gateway to Ladakh.',
        image: '/images/hero3.jpeg'
    }
];

const InteractiveMap = () => {
    const [activeLocation, setActiveLocation] = useState(locations[0]);

    return (
        <section className="py-20 bg-slate-900 relative overflow-hidden text-white">

            {/* Background Image of Map (Abstract) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/4/41/India_Jammu_and_Kashmir_location_map.svg')] bg-cover bg-center grayscale" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
                        Explore the <span className="text-meadow-green">Map</span>
                    </h2>
                    <p className="text-gray-400">Click on the locations to know more about distances and highlights.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Map Area */}
                    <div className="relative w-full aspect-square bg-white/5 rounded-full border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center p-8 backdrop-blur-sm">

                        {/* Connecting Lines (Decorative) */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30 stroke-white stroke-1 stroke-dashed">
                            <line x1="30%" y1="40%" x2="20%" y2="25%" /> {/* Srinagar to Gulmarg */}
                            <line x1="30%" y1="40%" x2="60%" y2="60%" /> {/* Srinagar to Pahalgam */}
                            <line x1="30%" y1="40%" x2="55%" y2="20%" /> {/* Srinagar to Sonmarg */}
                        </svg>

                        {locations.map((loc) => (
                            <motion.button
                                key={loc.id}
                                style={{ top: loc.top, left: loc.left }}
                                className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-20 group`}
                                onClick={() => setActiveLocation(loc)}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            >
                                <div className={`relative px-4 py-2 rounded-full flex items-center gap-2 border transition-all duration-300 
                                    ${activeLocation.id === loc.id
                                        ? 'bg-sunset-orange border-sunset-orange text-white scale-110 shadow-[0_0_20px_rgba(255,122,0,0.6)]'
                                        : 'bg-slate-800 border-white/20 text-gray-300 hover:bg-slate-700'}`}
                                >
                                    <FaMapMarkerAlt />
                                    <span className="font-bold whitespace-nowrap">{loc.name}</span>
                                </div>
                                {/* Pulse Effect */}
                                {activeLocation.id === loc.id && (
                                    <div className="absolute inset-0 rounded-full border-2 border-sunset-orange animate-ping opacity-60 pointer-events-none" />
                                )}
                            </motion.button>
                        ))}
                    </div>

                    {/* Info Card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeLocation.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md"
                        >
                            <div className="h-48 w-full rounded-xl overflow-hidden mb-6 relative">
                                <img src={activeLocation.image} alt={activeLocation.name} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                <h3 className="absolute bottom-4 left-4 text-3xl font-playfair font-bold">{activeLocation.name}</h3>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-lg text-gray-300">
                                    <FaCarSide className="text-meadow-green text-2xl" />
                                    <span>{activeLocation.distance}</span>
                                </div>
                                <div className="flex items-center gap-4 text-lg text-gray-300">
                                    <FaCamera className="text-sky-400 text-2xl" />
                                    <span>{activeLocation.desc}</span>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default InteractiveMap;
