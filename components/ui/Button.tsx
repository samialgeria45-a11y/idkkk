import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";
  
  const variants = {
    primary: "bg-primary text-background hover:bg-primaryDark rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30",
    secondary: "bg-surfaceHighlight text-white hover:bg-white/10 border border-border rounded-xl",
    outline: "bg-transparent border-2 border-border text-text-muted hover:text-white hover:border-primary hover:bg-primary/5 rounded-xl",
    ghost: "bg-transparent text-text-muted hover:text-white hover:bg-white/5 rounded-lg",
    glass: "bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 rounded-xl"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-4 text-base",
    icon: "p-2.5",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${isLoading ? 'relative text-transparent transition-none hover:text-transparent' : ''}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && (
         <div className="absolute inset-0 flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
         </div>
      )}
      {children}
    </button>
  );
};