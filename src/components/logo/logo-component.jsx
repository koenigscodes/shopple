import { faUnderline } from '@fortawesome/free-solid-svg-icons';
import React from 'react'
import { Link } from 'react-router-dom';

const Logo = ({ className }) => {
  return (
    <Link to='/'>
      <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 90"
      className={className}
      >
      {/* Gradient definition */}
      <defs>
        <linearGradient id="grayFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#111827" />
          <stop offset="40%" stopColor="#6B7280" />
          <stop offset="60%" stopColor="#6B7280" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>
      </defs>

      {/* Brand name */}
      <text
        x="0"
        y="50"
        fontFamily="Inter, sans-serif"
        fontWeight="900"
        fontSize="40"
        fill="url(#grayFade)"
        textDecoration={"underline"}
      >
        Shopple
      </text>

      {/* Tagline */}
      <text
        x="2"
        y="70"
        fontFamily="Inter, sans-serif"
        fontSize="14"
        fill="#6B7280"
        
      >
        Own Your <tspan fill="#EAB308" fontWeight="600">Apple</tspan>
      </text>
      </svg>
    </Link>
  ) 
}

export default Logo;