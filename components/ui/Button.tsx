import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ children, fullWidth, className = '', href, ...props }) => {
  const baseStyles = "bg-[#1786ff] hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-[90px] transition-all duration-300 shadow-lg hover:shadow-blue-500/30 text-center text-lg md:text-xl font-display";
  const widthStyles = fullWidth ? "w-full block" : "inline-block";
  
  if (href) {
    return (
      <a href={href} className={`${baseStyles} ${widthStyles} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button className={`${baseStyles} ${widthStyles} ${className}`} {...props}>
      {children}
    </button>
  );
};