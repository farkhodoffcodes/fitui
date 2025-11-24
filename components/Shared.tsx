import React, { useRef, useEffect } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "py-4 px-6 rounded-full font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-[#0f292c] text-white shadow-lg border border-[#2dd4bf]/20 hover:bg-[#163c40]",
    secondary: "bg-white text-[#0f292c] hover:bg-gray-100",
    glass: "bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-5 text-white ${onClick ? 'cursor-pointer active:bg-white/15 transition-colors' : ''} ${className}`}
  >
    {children}
  </div>
);

// Horizontal Ruler for Weight/Height selection
interface RulerProps {
  min: number;
  max: number;
  value: number;
  unit: string;
  onChange: (val: number) => void;
}

export const Ruler: React.FC<RulerProps> = ({ min, max, value, unit, onChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  // Generate ticks
  const ticks = [];
  for (let i = min; i <= max; i++) {
    ticks.push(i);
  }

  const PIXELS_PER_UNIT = 10; // Space between ticks

  // Center the initial value
  useEffect(() => {
    if (containerRef.current) {
        const centerOffset = containerRef.current.clientWidth / 2;
        const initialScroll = (value - min) * 10 * PIXELS_PER_UNIT - centerOffset; // 10 ticks per unit visually
        // This is a simplified mock ruler. 
    }
  }, []);

  // Simplified interactive slider instead of complex canvas ruler for robustness in this demo
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="text-6xl font-bold mb-2 text-[#0f292c] mix-blend-screen">{value}</div>
      <div className="text-gray-400 font-medium mb-8">{unit}</div>
      
      <input 
        type="range" 
        min={min} 
        max={max} 
        value={value} 
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#2dd4bf]"
      />
      
      {/* Visual Tick Marks Simulation */}
      <div className="w-full flex justify-between mt-4 px-2 text-xs text-gray-500">
        <span>{min}</span>
        <span>{Math.floor((min + max) / 2)}</span>
        <span>{max}</span>
      </div>
    </div>
  );
};

interface ArcSliderProps {
  value: number;
  min: number;
  max: number;
  label: string;
  subLabel: string;
  onChange: (val: number) => void;
}

export const ArcSlider: React.FC<ArcSliderProps> = ({ value, min, max, label, subLabel, onChange }) => {
    // Calculate percentage for simple visualization
    const percentage = ((value - min) / (max - min)) * 100;
    
    return (
      <div className="relative flex flex-col items-center justify-center w-64 h-64 mx-auto">
          {/* Background Circle */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
             <circle 
                cx="50" cy="50" r="40" 
                fill="transparent" 
                stroke="rgba(255,255,255,0.1)" 
                strokeWidth="8"
                strokeLinecap="round"
             />
             {/* Progress Circle */}
             <circle 
                cx="50" cy="50" r="40" 
                fill="transparent" 
                stroke="#0f292c" 
                strokeWidth="8" 
                strokeDasharray={`${percentage * 2.51} 251.2`} 
                strokeLinecap="round"
                className="transition-all duration-300 ease-out"
             />
          </svg>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-6xl font-bold text-[#0f292c]">{value}</span>
              <span className="text-sm text-[#0f292c] opacity-80 mt-2">{label}</span>
              <span className="text-xs text-gray-500 mt-1">{subLabel}</span>
          </div>

          <input 
            type="range" 
            min={min} 
            max={max} 
            value={value} 
            onChange={(e) => onChange(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
      </div>
    )
}
