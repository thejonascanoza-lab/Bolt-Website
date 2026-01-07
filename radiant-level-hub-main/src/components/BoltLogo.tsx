import { Zap } from 'lucide-react';

interface BoltLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const BoltLogo = ({ className = '', size = 'md' }: BoltLogoProps) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  const iconSizes = {
    sm: 16,
    md: 24,
    lg: 36,
  };

  return (
    <div className={`flex items-center font-heading font-extrabold ${sizeClasses[size]} ${className}`}>
      <span className="text-foreground">B</span>
      <Zap 
        size={iconSizes[size]} 
        className="text-primary fill-primary -mx-0.5" 
        strokeWidth={2.5}
      />
      <span className="text-foreground">LT</span>
    </div>
  );
};

export default BoltLogo;