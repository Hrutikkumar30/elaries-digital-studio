import React from 'react';
import { motion } from 'framer-motion';

interface ElectricBorderProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

const ElectricBorder: React.FC<ElectricBorderProps> = ({ 
  children, 
  className = "", 
  glowColor = "var(--accent-main)" 
}) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`relative group p-[2px] rounded-2xl overflow-hidden ${className} shadow-2xl`}
    >
      {/* Moving Electric Gradient Border */}
      <div className="absolute inset-0 opacity-30 group-hover:opacity-100 transition-opacity duration-700">
        <div 
          className="absolute inset-[-500%] animate-[spin_3s_linear_infinite] group-hover:animate-[spin_1.5s_linear_infinite]"
          style={{
            background: `conic-gradient(from 0deg, transparent 0 300deg, ${glowColor} 330deg, #fff 345deg, ${glowColor} 360deg)`
          }}
        />
      </div>
      
      {/* Background Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 blur-xl"
        style={{ backgroundColor: glowColor.includes('var') ? glowColor : glowColor }}
      />
      
      {/* Inner Content Container */}
      <div className="relative bg-ocean-deep rounded-[14px] h-full w-full overflow-hidden z-10">
        {children}
        
        {/* Shine Overlay on Hover */}
        <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none bg-gradient-to-r from-transparent via-white/10 to-transparent z-20" />
      </div>
    </motion.div>
  );
};

export default ElectricBorder;