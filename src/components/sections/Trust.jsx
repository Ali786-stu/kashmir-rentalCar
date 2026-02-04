import { motion } from 'framer-motion';
import GlassCard from '../common/GlassCard';
import { PiShieldCheck, PiUsersThree, PiHeadset, PiWallet, PiHouseLine } from 'react-icons/pi';

const trustItems = [
    {
        id: 1,
        icon: <PiShieldCheck className="text-4xl text-sunset-orange" />,
        title: "5+ Years Experience",
        desc: "Local experts dealing exclusively in Kashmir tourism."
    },
    {
        id: 2,
        icon: <PiUsersThree className="text-4xl text-meadow-green" />,
        title: "500+ Happy Families",
        desc: "Rated 4.9/5 stars by our satisfied travelers."
    },
    {
        id: 3,
        icon: <PiHeadset className="text-4xl text-sky-400" />,
        title: "24x7 Support",
        desc: "On-ground support team available throughout your trip."
    },
    {
        id: 4,
        icon: <PiWallet className="text-4xl text-gold-accent" />,
        title: "Budget Packages",
        desc: "Customized plans focusing on value without compromising quality."
    },
    {
        id: 5,
        icon: <PiHouseLine className="text-4xl text-rose-400" />,
        title: "Safe Stays",
        desc: "Verified premium hotels and safe transport partners."
    }
];

const Trust = () => {
    return (
        <section className="relative py-20 bg-gradient-to-b from-kashmir-blue to-slate-900 text-white overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-purple-500 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-meadow-green rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-playfair font-bold mb-4"
                    >
                        Why Travel With Us?
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 100 }}
                        viewport={{ once: true }}
                        className="h-1 bg-sunset-orange mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {trustItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <GlassCard hoverEffect={true} className="group h-full flex flex-col items-center text-center p-8 bg-white/5 border-white/10 relative overflow-hidden">
                                <div className="mb-6 relative">
                                    {/* Rotating Ring */}
                                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/30 animate-[spin_10s_linear_infinite] group-hover:animate-[spin_3s_linear_infinite] transition-all" />

                                    {/* Icon Container */}
                                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center backdrop-blur-sm relative z-10 border border-white/10 group-hover:border-white/30 transition-colors">
                                        {item.icon}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-white/90">{item.title}</h3>
                                <p className="text-sm text-gray-300 font-light leading-relaxed">{item.desc}</p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trust;
