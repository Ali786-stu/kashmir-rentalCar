import Hero from '../components/sections/Hero';
import About3D from '../components/sections/About3D';
import SeasonalSpecials from '../components/sections/SeasonalSpecials';
import Trust from '../components/sections/Trust';
import TripPlanner from '../components/sections/TripPlanner';
import InteractiveMap from '../components/sections/InteractiveMap';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';

const Home = () => {
    return (
        <>
            <Hero />
            <About3D />
            <SeasonalSpecials />
            <Trust />
            <TripPlanner />
            <InteractiveMap />
            <Testimonials />
            <Contact />
        </>
    );
};

export default Home;
