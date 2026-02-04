import { motion } from 'framer-motion';
import DualSlideButton from '../common/DualSlideButton';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-snow-white relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-playfair font-bold text-kashmir-blue mb-6">
                            Plan Your Dream <br /> Trip Today
                        </h2>
                        <p className="text-gray-600 mb-8 text-lg">
                            Authorized & Registered Tour Operator based in Srinagar.
                            We craft the best experiences for you.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-kashmir-blue/10 rounded-full flex items-center justify-center text-kashmir-blue text-xl">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Call Us 24/7</p>
                                    <a href="tel:+919999999999" className="text-xl font-bold">+91 99999 99999</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-meadow-green/10 rounded-full flex items-center justify-center text-meadow-green text-2xl">
                                    <FaWhatsapp />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">WhatsApp Support</p>
                                    <a href="https://wa.me/919999999999" target="_blank" className="text-xl font-bold">+91 99999 99999</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-sunset-orange/10 rounded-full flex items-center justify-center text-sunset-orange text-xl">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Visit Office</p>
                                    <p className="font-bold">Boulevard Road, Dal Lake, Srinagar, Kashmir</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
                    >
                        <h3 className="text-2xl font-bold mb-6 font-playfair text-kashmir-blue">Quick Enquiry</h3>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">Your Name</label>
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-kashmir-blue focus:ring-1 focus:ring-kashmir-blue outline-none transition-all" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">Phone Number</label>
                                <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-kashmir-blue focus:ring-1 focus:ring-kashmir-blue outline-none transition-all" placeholder="+91 0000000..." />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-kashmir-blue focus:ring-1 focus:ring-kashmir-blue outline-none transition-all" placeholder="I want to visit Kashmir..." />
                            </div>
                            <DualSlideButton
                                text="Send Enquiry"
                                variant="primary"
                                className="w-full justify-center"
                                onClick={(e) => e.preventDefault()}
                            />
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
