import React, { useState } from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ value = 0, onChange, interactive = false }) => {
  const [hover, setHover] = useState(0);

  const labels = {
    1: 'Poor',
    2: 'Fair',
    3: 'Good',
    4: 'Very Good',
    5: 'Excellent'
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const isFull = (hover || value) >= i;
      const isHalf = !isFull && (hover || value) >= i - 0.5;

      stars.push(
        <span
          key={i}
          className={`${interactive ? 'cursor-pointer' : ''} transition-colors`}
          onMouseEnter={() => interactive && setHover(i)}
          onMouseLeave={() => interactive && setHover(0)}
          onClick={() => interactive && onChange && onChange(i)}
        >
          <Star
            size={interactive ? 24 : 18}
            fill={isFull ? "#F5A623" : (isHalf ? "url(#half-star)" : "none")}
            color={isFull || isHalf ? "#F5A623" : "#D1D5DB"}
            className={isFull || isHalf ? "fill-[#F5A623]" : ""}
          />
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        <svg width="0" height="0">
          <defs>
            <linearGradient id="half-star">
              <stop offset="50%" stopColor="#F5A623" />
              <stop offset="50%" stopColor="#D1D5DB" />
            </linearGradient>
          </defs>
        </svg>
        {renderStars()}
      </div>
      {interactive && value > 0 && (
        <span className="text-sm font-medium text-gray-600">{labels[Math.round(value)]}</span>
      )}
    </div>
  );
};

export default StarRating;
