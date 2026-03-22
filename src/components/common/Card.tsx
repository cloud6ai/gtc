import { ReactNode } from 'react';

interface CardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
}

/**
 * Reusable card component with subtle hover effects
 * Designed for service/feature listings with enterprise aesthetics
 */
const Card = ({ title, description, icon, className = '' }: CardProps) => {
  return (
    <div className={`group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-400 hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden ${className}`} style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)', transition: 'all 0.3s ease' }} onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 12px 40px rgba(37,99,235,0.15)')} onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)')}>
      {/* Top accent gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {icon && (
        <div className="mb-5 text-blue-600 group-hover:scale-110 group-hover:text-blue-500 transition-all duration-300">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold mb-2.5 text-gray-900 tracking-tight">
        {title}
      </h3>
      <p className="text-gray-500 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
};

export default Card;
