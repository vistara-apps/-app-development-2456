import React from 'react'
import { clsx } from 'clsx'

const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}) => {
  const variants = {
    default: 'bg-surface border border-border shadow-card',
    withImage: 'bg-surface border border-border shadow-card overflow-hidden',
    elevated: 'bg-surface border border-border shadow-modal'
  }
  
  const classes = clsx(
    'rounded-lg',
    variants[variant],
    className
  )
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

const CardHeader = ({ children, className = '' }) => (
  <div className={clsx('p-6 pb-4', className)}>
    {children}
  </div>
)

const CardContent = ({ children, className = '' }) => (
  <div className={clsx('p-6 pt-0', className)}>
    {children}
  </div>
)

const CardFooter = ({ children, className = '' }) => (
  <div className={clsx('p-6 pt-4', className)}>
    {children}
  </div>
)

Card.Header = CardHeader
Card.Content = CardContent
Card.Footer = CardFooter

export default Card