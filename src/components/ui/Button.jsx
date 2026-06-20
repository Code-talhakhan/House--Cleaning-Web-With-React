import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'gold', 
  onClick, 
  type = 'button', 
  className = '', 
  id = '', 
  isPulse = false,
  isLoading = false
}) => {
  const baseStyles = 'px-8 py-3.5 rounded-[4px] font-sans font-semibold tracking-wider text-xs uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer btn-shimmer select-none';
  
  const variants = {
    gold: 'bg-gradient-to-r from-[#C9A84C] to-[#E3C878] text-[#1B1F3B] hover:shadow-[0_10px_25px_-10px_rgba(201,168,76,0.4)] border border-transparent',
    outline: 'border border-white text-white bg-transparent hover:bg-white hover:text-[#1B1F3B]',
    outlineNavy: 'border border-[#1B1F3B] text-[#1B1F3B] bg-transparent hover:bg-[#1B1F3B] hover:text-white',
    navy: 'bg-[#1B1F3B] text-[#F5F5F0] hover:bg-[#2D3561] border border-transparent'
  };

  const getStyleString = () => {
    // Standard tailwind/css styling or inline-style if Tailwind is not present.
    // Wait! Are we using pure CSS or Tailwind? The user said "Vanilla CSS for maximum flexibility and control. Avoid using TailwindCSS unless the USER explicitly requests it".
    // Ah! Let's check: "Avoid using TailwindCSS unless the USER explicitly requests it; in this case, first confirm which TailwindCSS version to use."
    // Let's NOT use Tailwind in our JSX classnames if we don't have Tailwind installed! Wait, let's verify if Tailwind is installed. We saw in package.json that only Vite + React is installed. There is no Tailwind in dependencies!
    // That means we must use vanilla CSS classes and custom CSS in globals.css, or inline style.
    // Let's make sure we write clean CSS in globals.css and map classnames to CSS classes!
    // Yes! Let's style our buttons, cards, etc. using vanilla CSS!
    // Let's define the class names: e.g. `btn btn-gold`, `btn btn-outline`, `btn btn-navy`, etc.
    // In Button.jsx, let's use:
    // variant === 'gold' -> 'btn btn-gold'
    // variant === 'outline' -> 'btn btn-outline'
    // variant === 'outlineNavy' -> 'btn btn-outline-navy'
    // variant === 'navy' -> 'btn btn-navy'
    // Let's check what animations are required:
    // "Gold gradient with shimmer hover sweep animation"
    // "Book Now CTA: subtle pulse animation to draw attention"
    // Let's implement these using framer-motion and the CSS classes we define.
  };

  return (
    <motion.button
      type={type}
      id={id}
      onClick={onClick}
      className={`btn btn-${variant} ${isPulse ? 'pulse-button' : ''} ${className}`}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      disabled={isLoading}
    >
      {isLoading ? (
        <span className="spinner"></span>
      ) : (
        children
      )}
    </motion.button>
  );
};

export default Button;
