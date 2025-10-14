import { motion } from 'framer-motion';

export const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  href, 
  download,
  className = '',
  ...props 
}) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-editor-bg';
  
  const variants = {
    primary: 'bg-editor-accent text-white hover:bg-blue-600 focus:ring-editor-accent',
    secondary: 'bg-editor-secondary text-white hover:bg-purple-600 focus:ring-editor-secondary',
    outline: 'border-2 border-editor-accent text-editor-accent hover:bg-editor-accent hover:text-white focus:ring-editor-accent',
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  const MotionButton = motion.button;
  const MotionLink = motion.a;

  if (href) {
    return (
      <MotionLink
        href={href}
        {...(download ? { download } : { target: "_blank", rel: "noopener noreferrer" })}
        className={classes}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        {...props}
      >
        {children}
      </MotionLink>
    );
  }

  return (
    <MotionButton
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </MotionButton>
  );
};

