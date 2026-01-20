import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default',
  size = 'md',
  className = ''
}) => {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-primary-100 text-primary-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800'
  };
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm'
  };
  
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};

interface DifficultyBadgeProps {
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'master';
}

export const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({ level }) => {
  const levelConfig = {
    beginner: { label: '入门', variant: 'success' as const },
    intermediate: { label: '进阶', variant: 'primary' as const },
    advanced: { label: '高级', variant: 'warning' as const },
    expert: { label: '专家', variant: 'danger' as const },
    master: { label: '大师', variant: 'danger' as const }
  };
  
  const config = levelConfig[level];
  
  return <Badge variant={config.variant}>{config.label}</Badge>;
};
