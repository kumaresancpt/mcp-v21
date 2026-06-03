import React from 'react'

/**
 * Logo — matches Figma node 40:5200 (313 × 73.5 px, fixed layout).
 * All child elements are absolutely positioned to match the Figma pixel values.
 * Shield icon: Professional visitor security badge with purple accent
 */
const ShieldIcon = () => (
  <svg
    width="56.18px"
    height="66.6px"
    viewBox="0 0 56 67"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ overflow: 'visible' }}
  >
    {/* Outer shield shape with gradient */}
    <defs>
      <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#7C3AED" />
        <stop offset="100%" stopColor="#5B21B6" />
      </linearGradient>
    </defs>
    
    {/* Shield background */}
    <path
      d="M28 5C28 5 8 15 8 30C8 45 28 62 28 62C28 62 48 45 48 30C48 15 28 5 28 5Z"
      fill="url(#shieldGradient)"
      stroke="#5B21B6"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    
    {/* Inner lighter section */}
    <path
      d="M28 10C28 10 13 18 13 30C13 42 28 56 28 56C28 56 43 42 43 30C43 18 28 10 28 10Z"
      fill="#8B5CF6"
      opacity="0.3"
    />
    
    {/* Inner "V" letter for Visitor */}
    <text
      x="28"
      y="40"
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize="28"
      fontWeight="900"
      fill="white"
      fontFamily="'Inter', 'Satoshi', sans-serif"
      letterSpacing="-0.5"
    >
      V
    </text>
  </svg>
)

const Logo: React.FC = () => (
  <div style={{ position: 'relative', width: '313px', height: '73.5px' }}>
    {/* Shield / visitor icon SVG */}
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: '3.46px',
        width: '56.18px',
        height: '66.6px',
      }}
    >
      <ShieldIcon />
    </div>

    {/* "VISITOR" wordmark */}
    <span
      style={{
        position: 'absolute',
        left: '65.71px',
        top: '8.65px',
        fontFamily: 'Satoshi, Inter, sans-serif',
        fontWeight: 900,
        fontSize: '31.127px',
        color: '#5B21B6',
        whiteSpace: 'nowrap',
        lineHeight: 'normal',
      }}
    >
      VISITOR
    </span>

    {/* "Powered by" + Changepond logo */}
    <div
      style={{
        position: 'absolute',
        left: '65.71px',
        top: '48.42px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          fontFamily: 'Satoshi, Inter, sans-serif',
          fontWeight: 500,
          fontSize: '12.105px',
          color: '#000000',
          lineHeight: 'normal',
        }}
      >
        Powered by
      </span>
      <span
        style={{
          fontFamily: 'Satoshi, Inter, sans-serif',
          fontWeight: 600,
          fontSize: '12.105px',
          color: '#5B21B6',
          lineHeight: 'normal',
        }}
      >
        CHANGEPOND
      </span>
    </div>
  </div>
)

export default Logo
