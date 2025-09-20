import React from 'react';

const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg border border-border transition-all duration-150';
  
  const variants = {
    default: 'shadow-card',
    withImage: 'overflow-hidden shadow-card',
    elevated: 'shadow-modal hover:shadow-lg',
    glass: 'glass-effect',
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;