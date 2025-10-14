import { Tilt } from 'react-tilt';
import { useState, useEffect } from 'react';

export const TiltWrapper = ({ children, options, ...props }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // On mobile, just render children without Tilt
  if (isMobile) {
    return <div {...props}>{children}</div>;
  }

  // On desktop, use Tilt
  return (
    <Tilt options={options} {...props}>
      {children}
    </Tilt>
  );
};

