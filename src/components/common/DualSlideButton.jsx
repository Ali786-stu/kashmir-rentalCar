import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

/**
 * DualSlideButton
 * A premium button with a dual-slide hover effect (top/bottom merge).
 * 
 * @param {string} text - Button text
 * @param {function} onClick - Click handler
 * @param {string} icon - React Node for icon (optional)
 * @param {string} variant - 'primary' | 'secondary'
 * @param {string} className - Extra classes
 */
const DualSlideButton = ({ text, onClick, icon, variant = 'primary', className = '' }) => {
    const baseStyles = "relative px-8 py-3 overflow-hidden font-semibold transition-all duration-300 rounded-full group";

    // Varianting - but the slide effect will be the main "fill"
    const variants = {
        primary: "border-2 border-sunset-orange text-sunset-orange hover:text-white",
        secondary: "border-2 border-white text-white hover:text-white",
    };

    const bgColors = {
        primary: "bg-sunset-orange",
        secondary: "bg-kashmir-blue", // Deep blue slide for secondary
    };

    return (
        <button
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {/* Top Half Slide */}
            <span className={`absolute top-0 left-0 w-full h-1/2 ${bgColors[variant]} -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0`} />

            {/* Bottom Half Slide */}
            <span className={`absolute bottom-0 left-0 w-full h-1/2 ${bgColors[variant]} translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0`} />

            {/* Content - Ensure it stays on top */}
            <span className="relative z-10 flex items-center gap-2 group-hover:scale-105 transition-transform duration-300">
                {icon && <span className="text-xl">{icon}</span>}
                {text}
            </span>
        </button>
    );
};

DualSlideButton.propTypes = {
    text: PropTypes.string.isRequired,
    onClick: PropTypes.func,
    icon: PropTypes.node,
    variant: PropTypes.oneOf(['primary', 'secondary']),
    className: PropTypes.string,
};

export default DualSlideButton;
