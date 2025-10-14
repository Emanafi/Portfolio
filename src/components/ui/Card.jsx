import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';

export const Card = ({ 
  children, 
  className = '', 
  hover = true,
  onClick,
  tilt = true,
  glow = false,
  ...props 
}) => {
  const hoverAnimation = hover ? {
    y: -8,
  } : {};

  const CardContent = (
    <motion.div
      className={`relative group ${onClick ? 'cursor-pointer' : ''} ${className}`}
      whileHover={hoverAnimation}
      onClick={onClick}
      {...props}
    >
      {/* Glow effect on hover */}
      {glow && (
        <div className="absolute inset-0 bg-gradient-to-br from-editor-accent/30 via-editor-secondary/20 to-transparent rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
      )}
      
      {/* Glass card */}
      <div className="relative bg-editor-surface/80 backdrop-blur-sm rounded-lg p-6 border border-editor-text-secondary/20 group-hover:border-editor-accent/50 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
        {children}
      </div>
    </motion.div>
  );

  if (tilt) {
    return (
      <Tilt options={{ max: 5, scale: 1.02, speed: 300 }}>
        {CardContent}
      </Tilt>
    );
  }

  return CardContent;
};
