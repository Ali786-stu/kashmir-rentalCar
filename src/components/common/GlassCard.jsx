import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hoverEffect = false }) => {
    const hoverStyles = hoverEffect ? "hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500" : "";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`glass-dark rounded-xl p-6 ${hoverStyles} ${className}`}
        >
            {children}
        </motion.div>
    );
};

GlassCard.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    hoverEffect: PropTypes.bool,
};

export default GlassCard;
