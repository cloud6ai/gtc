interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
  href?: string;
}

/**
 * Button component with enterprise styling
 * Supports primary and secondary variants
 */
const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  href 
}: ButtonProps) => {
  const baseClasses = 'px-6 py-3 rounded font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 inline-block text-center hover:scale-105 active:scale-95';
  
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-600 shadow-md hover:shadow-xl',
    secondary: 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 focus:ring-gray-400 shadow-sm hover:shadow-md',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
};

export default Button;
