import React from 'react';

interface TextProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  gradient?: boolean;
  reveal?: boolean;
  as?: React.ElementType;
}

export const Heading1: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'h1' 
}) => {
  const classes = [
    'h1',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const Heading2: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'h2' 
}) => {
  const classes = [
    'h2',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const Heading3: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'h3' 
}) => {
  const classes = [
    'h3',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const Heading4: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'h4' 
}) => {
  const classes = [
    'h4',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const Lead: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'p' 
}) => {
  const classes = [
    'lead',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const BodyText: React.FC<TextProps & { size?: 'small' | 'normal' | 'large' }> = ({ 
  children, 
  className = '', 
  size = 'normal',
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'p' 
}) => {
  const sizeClass = size === 'small' ? 'body-small' : size === 'large' ? 'body-large' : '';
  
  const classes = [
    sizeClass,
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const Caption: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'span' 
}) => {
  const classes = [
    'caption',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const Overline: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'span' 
}) => {
  const classes = [
    'overline',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const CTAText: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'span' 
}) => {
  const classes = [
    'cta-text',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};

export const ButtonText: React.FC<TextProps> = ({ 
  children, 
  className = '', 
  glow = false, 
  gradient = false,
  reveal = false,
  as: Component = 'span' 
}) => {
  const classes = [
    'button-text',
    glow ? 'text-glow' : '',
    gradient ? 'text-gradient' : '',
    reveal ? 'text-reveal' : '',
    className
  ].filter(Boolean).join(' ');
  
  return <Component className={classes}>{children}</Component>;
};