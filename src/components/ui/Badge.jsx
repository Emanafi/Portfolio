import { motion } from 'framer-motion';

export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-editor-accent/20 text-editor-accent border-editor-accent/30 hover:bg-editor-accent/30 hover:border-editor-accent/50',
    purple: 'bg-editor-secondary/20 text-editor-secondary border-editor-secondary/30 hover:bg-editor-secondary/30 hover:border-editor-secondary/50',
    green: 'bg-editor-success/20 text-editor-success border-editor-success/30 hover:bg-editor-success/30 hover:border-editor-success/50',
    gray: 'bg-editor-text-secondary/20 text-editor-text border-editor-text-secondary/30 hover:bg-editor-text-secondary/30',
  };

  return (
    <motion.span
      className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono border transition-all cursor-default ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.span>
  );
};
