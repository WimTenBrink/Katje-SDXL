import React from 'react';

/**
 * Katje B.V. Logo - "K" with tail and cat-ears
 */
export const KatjeLogo = ({ className = "w-8 h-8", size }: { className?: string; size?: number }) => (
  <svg 
    width={size}
    height={size}
    viewBox="0 0 100 100" 
    className={className} 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Cat Ears */}
    <path d="M25 25 L35 5 L45 25 Z" />
    <path d="M55 25 L65 5 L75 25 Z" />
    
    {/* Letter K */}
    <path d="M30 20 V80 M30 50 L65 15 M35 55 L65 85" stroke="currentColor" strokeWidth="12" strokeLinecap="round" fill="none" />
    
    {/* Tail */}
    <path d="M65 85 C 80 85, 90 75, 90 60 C 90 45, 80 40, 75 45" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none" />
  </svg>
);
