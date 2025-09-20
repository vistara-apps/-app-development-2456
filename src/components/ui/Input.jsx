import React from 'react'
import { clsx } from 'clsx'

const Input = ({ 
  className = '', 
  type = 'text', 
  ...props 
}) => {
  const classes = clsx(
    'w-full px-3 py-2 border border-border rounded-md',
    'bg-surface text-text-primary placeholder-text-secondary',
    'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    className
  )
  
  return (
    <input type={type} className={classes} {...props} />
  )
}

export default Input