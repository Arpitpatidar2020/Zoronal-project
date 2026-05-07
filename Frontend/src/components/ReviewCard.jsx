import React from 'react';
import StarRating from './StarRating';

const ReviewCard = ({ review }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('en-GB', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).replace(/\//g, '-');
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="bg-white p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold border border-primary/20 shadow-sm overflow-hidden">
            {review.profileImage ? (
              <img src={review.profileImage} alt={review.fullName} className="w-full h-full object-cover" />
            ) : (
              getInitials(review.fullName)
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 leading-tight">{review.fullName}</h4>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-tight">{formatDate(review.createdAt)}</p>
          </div>
        </div>
        <StarRating value={review.rating} />
      </div>

      <div className="pl-1">
        <h5 className="text-xs font-bold text-slate-700 mb-1.5">{review.subject}</h5>
        <p className="text-slate-600 text-[13px] leading-relaxed">
          {review.reviewText}
        </p>
      </div>
    </div>
  );
};

export default ReviewCard;
