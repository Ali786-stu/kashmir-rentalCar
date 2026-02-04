import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaUsers, FaUser, FaHiking, FaWhatsapp } from 'react-icons/fa';
import DualSlideButton from '../common/DualSlideButton';

const tripTypes = [
    { id: 'honeymoon', icon: <FaHeart />, label: 'Honeymoon' },
    { id: 'family', icon: <FaUsers />, label: 'Family' },
    { id: 'friends', icon: <FaHiking />, label: 'Friends' },
    { id: 'solo', icon: <FaUser />, label: 'Solo' },
];

const durations = [
    { id: '3-4', label: '3-4 Days' },
    { id: '5-7', label: '5-7 Days' },
    { id: '8+', label: '8+ Days' },
];

const budgets = [
    { id: 'budget', label: 'Budget' },
    { id: 'standard', label: 'Standard' },
    { id: 'luxury', label: 'Luxury' },
];

const TripPlanner = () => {
    const [selection, setSelection] = useState({
        type: '',
        duration: '',
        budget: ''
    });

    const handleSelect = (category, value) => {
        setSelection(prev => ({ ...prev, [category]: value }));
    };

    const generateWhatsAppLink = () => {
        const { type, duration, budget } = selection;
        if (!type || !duration || !budget) return;

        const message = `Salam! I want to plan a Kashmir trip.%0A%0A*Preferences:*%0A- Type: ${type}%0A- Duration: ${duration}%0A- Budget: ${budget}%0A%0APlease share best packages.`;
        window.open(`https://wa.me/919999999999?text=${message}`, '_blank');
    };

    const isComplete = selection.type && selection.duration && selection.budget;

    return (
        <section className="py-20 relative bg-gradient-to-br from-kashmir-blue via-slate-900 to-black text-white overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-6xl font-playfair font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-400"
                    >
                        Design Your Dream Trip
                    </motion.h2>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Select your preferences below and let our AI connect you directly with the admin for a perfectly tailored package.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-12">
                    {/* Step 1: Trip Type */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-playfair text-meadow-green">1. Who are you traveling with?</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {tripTypes.map((item) => (
                                <motion.div
                                    key={item.id}
                                    whileHover={{ scale: 1.05 }}
                                    onClick={() => handleSelect('type', item.label)}
                                    className={`cursor-pointer p-6 rounded-xl border transition-all duration-300 flex flex-col items-center gap-3
                                        ${selection.type === item.label
                                            ? 'bg-sunset-orange border-sunset-orange shadow-[0_0_20px_rgba(255,122,0,0.4)]'
                                            : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                                >
                                    <span className="text-3xl">{item.icon}</span>
                                    <span className="font-medium">{item.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Step 2: Duration */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className={`space-y-4 transition-opacity duration-500 ${selection.type ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
                    >
                        <h3 className="text-xl font-playfair text-sky-400">2. How many days?</h3>
                        <div className="grid grid-cols-3 gap-4">
                            {durations.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => handleSelect('duration', item.label)}
                                    className={`cursor-pointer p-4 rounded-lg border text-center transition-all duration-300
                                        ${selection.duration === item.label
                                            ? 'bg-sky-500 border-sky-500 shadow-[0_0_20px_rgba(14,165,233,0.4)] text-white'
                                            : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                                >
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Step 3: Budget */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className={`space-y-4 transition-opacity duration-500 ${selection.duration ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}
                    >
                        <h3 className="text-xl font-playfair text-gold-accent">3. Your Budget Preference?</h3>
                        <div className="grid grid-cols-3 gap-4">
                            {budgets.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => handleSelect('budget', item.label)}
                                    className={`cursor-pointer p-4 rounded-lg border text-center transition-all duration-300
                                        ${selection.budget === item.label
                                            ? 'bg-gold-accent border-gold-accent shadow-[0_0_20px_rgba(230,179,37,0.4)] text-black font-bold'
                                            : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                                >
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Action */}
                    <motion.div
                        className={`pt-8 flex justify-center transition-all duration-500 ${isComplete ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}
                    >
                        <DualSlideButton
                            text="Connect with Admin Now"
                            icon={<FaWhatsapp className="text-xl" />}
                            variant="secondary"
                            onClick={generateWhatsAppLink}
                            className="!bg-green-600 !border-green-600 !w-full md:!w-auto !py-4 !text-lg shadow-[0_0_30px_rgba(34,197,94,0.4)]"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default TripPlanner;
