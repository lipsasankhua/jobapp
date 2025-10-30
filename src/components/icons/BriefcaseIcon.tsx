import React from 'react';

interface IconProps {
  className?: string;
}

const BriefcaseIcon: React.FC<IconProps> = ({ className = "w-5 h-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.07a2.25 2.25 0 0 1-2.25 2.25H5.625a2.25 2.25 0 0 1-2.25-2.25v-4.07m16.5 0M20.25 14.15v-4.07a2.25 2.25 0 0 0-2.25-2.25H5.625a2.25 2.25 0 0 0-2.25 2.25v4.07m16.5 0M20.25 14.15M18 14.15v-4.07a2.25 2.25 0 0 0-2.25-2.25h-2.5a2.25 2.25 0 0 0-2.25 2.25v4.07M18 14.15M5.625 14.15v-4.07a2.25 2.25 0 0 1 2.25-2.25h2.5a2.25 2.25 0 0 1 2.25 2.25v4.07m0 0M5.625 14.15" />
  </svg>
);

export default BriefcaseIcon;