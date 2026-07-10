import React from 'react';

interface RunnerProps {
  progress: number;
  isJumping: boolean;
}

export const Runner: React.FC<RunnerProps> = ({ progress, isJumping }) => {
  // Translate the runner horizontally based on progress from 20% to 70%
  const leftPosition = 20 + (progress * 0.5);

  return (
    <div 
      className={`absolute bottom-20 transition-all duration-300 ease-out z-30 ${isJumping ? 'animate-bounce' : ''}`}
      style={{ 
        left: `${leftPosition}%`, 
        transform: 'translateX(-50%)',
        transition: 'left 0.3s ease-out'
      }}
    >
      {/* SVG Simple Stickman Silhouette with Graduation Cap */}
      <svg 
        width="100" 
        height="120" 
        viewBox="0 0 100 120"
        className={`w-20 h-24 sm:w-26 sm:h-32 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)] ${isJumping ? 'scale-110' : ''}`}
      >
        {/* Shadow under the feet (relative to body bounce) */}
        <ellipse 
          cx="50" 
          cy="115" 
          rx={isJumping ? "12" : "22"} 
          ry="5" 
          fill="rgba(0, 0, 0, 0.4)" 
          className="transition-all duration-300"
        />

        {/* Runner Body Group - Always animated running cycle, with forward tilt */}
        <g 
          className="animate-runner-body" 
          style={{ 
            transformOrigin: '50px 75px',
            transform: 'rotate(10deg)' // slight forward lean
          }}
        >
          {/* Back Leg (Left Leg) */}
          <g className="animate-leg-left" style={{ transformOrigin: '45px 75px' }}>
            <path 
              d="M45,75 L30,95 L48,110" 
              fill="none" 
              stroke="#000000" 
              strokeWidth="9" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </g>

          {/* Front Leg (Right Leg) */}
          <g className="animate-leg-right" style={{ transformOrigin: '52px 75px' }}>
            <path 
              d="M52,75 L68,93 L54,111" 
              fill="none" 
              stroke="#000000" 
              strokeWidth="9" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </g>

          {/* Torso (lean built into coordinates and tilt) */}
          <path 
            d="M47,75 L53,46" 
            fill="none" 
            stroke="#000000" 
            strokeWidth="12" 
            strokeLinecap="round"
          />

          {/* Back Arm (Left Arm) */}
          <g className="animate-arm-left" style={{ transformOrigin: '48px 48px' }}>
            <path 
              d="M48,48 L28,58 L20,46" 
              fill="none" 
              stroke="#000000" 
              strokeWidth="8" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </g>

          {/* Front Arm (Right Arm) */}
          <g className="animate-arm-right" style={{ transformOrigin: '52px 48px' }}>
            <path 
              d="M52,48 L72,60 L78,48" 
              fill="none" 
              stroke="#000000" 
              strokeWidth="8" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </g>

          {/* Head (Black silhouette, no facial features) */}
          <circle cx="56" cy="30" r="10" fill="#000000" />

          {/* Toga Cap */}
          <g style={{ transform: 'rotate(-5deg)', transformOrigin: '56px 20px' }}>
            <polygon 
              points="56,10 76,17 56,24 36,17" 
              fill="#000000" 
              stroke="#ffffff" 
              strokeWidth="1"
            />
            <path 
              d="M48,17 L48,22 C48,24 64,24 64,22 L64,17" 
              fill="#000000" 
            />
            <path 
              d="M56,17 L38,22 L38,30" 
              fill="none" 
              stroke="#facc15" 
              strokeWidth="1.5" 
              strokeLinecap="round"
            />
            <circle cx="38" cy="31" r="1.5" fill="#facc15" />
          </g>
        </g>
      </svg>
    </div>
  );
};
