import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DualSlideButton from '../common/DualSlideButton';
import { FaSnowflake, FaSun } from 'react-icons/fa';

// Seasonal Data
const seasons = {
    winter: {
        id: 'winter',
        title: "Winter Wonderland",
        subtitle: "Experience the magic of snow in Gulmarg & Pahalgam",
        desc: "Skiing, snowboarding, and cozy houseboat stays amidst frozen lakes. Witness Kashmir covered in a blanket of white.",
        color: "from-blue-900 via-blue-800 to-slate-900",
        btnColor: "bg-blue-500",
        icon: <FaSnowflake className="animate-spin-slow" />,
        images: ["/images/hero10.jpeg", "/images/hero11.jpeg"]
    },
    summer: {
        id: 'summer',
        title: "Summer Paradise",
        subtitle: "Blooming gardens and lush green meadows",
        desc: "Shikara rides, trekking in Sonmarg, and exploring the vibrant Mughal Gardens. Experience the 'Switzerland of India' in full bloom.",
        color: "from-green-800 via-emerald-700 to-teal-900",
        btnColor: "bg-orange-500",
        icon: <FaSun className="animate-spin-slow text-yellow-400" />,
        images: ["/images/hero12.jpeg", "/images/hero13.jpeg"]
    }
};

const SeasonalSpecials = () => {
    const [season, setSeason] = useState('winter');
    const data = seasons[season];

    return (
        <section className={`relative py-20 transition-colors duration-1000 bg-gradient-to-br ${data.color} text-white overflow-hidden`}>

            {/* Toggle Switch */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20 bg-white/10 backdrop-blur-md rounded-full p-1 flex shadow-xl border border-white/20">
                <button
                    onClick={() => setSeason('winter')}
                    className={`px-6 py-2 rounded-full font-bold flex items-center gap-2 transition-all duration-500 ${season === 'winter' ? 'bg-white text-blue-900 shadow-lg' : 'text-white/70 hover:text-white'}`}
                >
                    <FaSnowflake /> Winter
                </button>
                <button
                    onClick={() => setSeason('summer')}
                    className={`px-6 py-2 rounded-full font-bold flex items-center gap-2 transition-all duration-500 ${season === 'summer' ? 'bg-white text-green-900 shadow-lg' : 'text-white/70 hover:text-white'}`}
                >
                    <FaSun /> Summer
                </button>
            </div>

            <div className="container mx-auto px-6 mt-12 relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={season}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                    >
                        {/* Text Content */}
                        <div className="space-y-6">
                            <div className="inline-block p-3 rounded-full bg-white/10 backdrop-blur border border-white/20 text-4xl mb-4">
                                {data.icon}
                            </div>
                            <h2 className="text-4xl md:text-6xl font-playfair font-bold leading-tight">
                                {data.title}
                            </h2>
                            <h3 className="text-xl md:text-2xl text-white/90 font-light italic">
                                {data.subtitle}
                            </h3>
                            <p className="text-gray-200 text-lg leading-relaxed max-w-lg">
                                {data.desc}
                            </p>
                            <DualSlideButton
                                text={`Explore ${season === 'winter' ? 'Winter' : 'Summer'} Packages`}
                                variant="secondary"
                                className={`!py-4 !px-8 mt-4 ${season === 'winter' ? '!border-blue-300' : '!border-green-300'}`}
                            />
                        </div>

                        {/* Images Collage */}
                        <div className="relative h-[400px] md:h-[500px]">
                            {/* Image 1 */}
                            <motion.img
                                src={data.images[0]}
                                className="absolute top-0 right-0 w-2/3 h-2/3 object-cover rounded-2xl shadow-2xl border-4 border-white transform rotate-3 z-10"
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            />
                            {/* Image 2 */}
                            <motion.img
                                src={data.images[1]}
                                className="absolute bottom-0 left-0 w-2/3 h-2/3 object-cover rounded-2xl shadow-2xl border-4 border-white transform -rotate-3 z-0 grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            />

                            {/* Decorative Elements */}
                            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[100px] -z-10 ${season === 'winter' ? 'bg-blue-400/30' : 'bg-yellow-400/30'}`} />
                        </div>

                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default SeasonalSpecials;
