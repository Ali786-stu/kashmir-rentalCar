import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/pagination';

const reviews = [
    {
        id: 1,
        name: "Rahul Sharma",
        location: "Mumbai",
        text: "The best trip of our lives! The team took care of everything from airport pickup to our houseboat stay. Highly recommended.",
        rating: 5
    },
    {
        id: 2,
        name: "Sarah Jenkins",
        location: "UK",
        text: "Kashmir is truly paradise. Thanks to Kashmir Travels for making it safe and memorable. The driver was very polite.",
        rating: 5
    },
    {
        id: 3,
        name: "Amit & Priya",
        location: "Delhi",
        text: "Our honeymoon package was perfect. Candlelight dinner at Dal Lake was the highlight. Affordable and luxury.",
        rating: 5
    },
    {
        id: 4,
        name: "Dr. Anjali Gupta",
        location: "Bangalore",
        text: "Professional service. Hotels were clean and view was amazing. Will visit again InshaAllah.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="py-20 bg-kashmir-blue text-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-sunset-orange/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-playfair font-bold mb-4">Happy Travelers</h2>
                    <div className="w-16 h-1 bg-white mx-auto opacity-50" />
                </div>

                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    className="pb-12"
                >
                    {reviews.map((review) => (
                        <SwiperSlide key={review.id}>
                            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-2xl h-full">
                                <FaQuoteLeft className="text-4xl text-white/20 mb-4" />
                                <p className="text-lg italic text-gray-200 mb-6 leading-relaxed">"{review.text}"</p>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-bold text-xl font-playfair">{review.name}</h4>
                                        <span className="text-sm text-gray-400">{review.location}</span>
                                    </div>
                                    <div className="flex text-gold-accent">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <FaStar key={i} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Testimonials;
