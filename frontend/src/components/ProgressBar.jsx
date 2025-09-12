import React from 'react';
import { useSpring, animated } from 'react-spring';
import { formatCurrency } from '../utils/helpers';

const ProgressBar = ({ value, max }) => {
  const percentage = max > 0 ? Math.round((value / max) * 100) : 0;

  const props = useSpring({ 
    width: `${percentage}%`, 
    from: { width: '0%' },
    config: { duration: 1000 }
  });

  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-teal-700">{formatCurrency(value)} raised</span>
        <span className="text-sm font-medium text-gray-700">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <animated.div className="bg-teal-500 h-2.5 rounded-full" style={props}></animated.div>
      </div>
    </div>
  );
};

export default ProgressBar;
