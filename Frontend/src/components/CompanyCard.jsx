import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

const CompanyCard = ({ company }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-');
  };

  const getFallbackLogo = (name) => {
    const letter = name ? name.charAt(0).toUpperCase() : '?';
    return (
      <div className="w-20 h-20 rounded-md bg-[#0F172A] flex items-center justify-center text-white text-4xl font-bold">
        {letter}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-md p-4 md:p-5 border border-gray-100 flex flex-col md:flex-row gap-4 md:gap-6 relative group transition-all">
      {/* Founded Date */}
      <div className="md:absolute md:top-4 md:right-5 text-[10px] md:text-[11px] text-gray-400 font-medium mb-1 md:mb-0">
        {company.foundedOn ? `Founded on ${formatDate(company.foundedOn)}` : ''}
      </div>

      <div className="flex-shrink-0 flex justify-center md:block">
        {company.logo ? (
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-md bg-white border border-gray-100 overflow-hidden flex items-center justify-center p-2">
            <img 
              src={company.logo} 
              alt={company.name} 
              className="w-full h-full object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(company.name)}&background=random&color=fff&size=128&bold=true`;
              }}
            />
          </div>
        ) : getFallbackLogo(company.name)}
      </div>

      <div className="flex-grow flex flex-col justify-between py-0 md:py-1 text-center md:text-left">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 leading-tight">{company.name}</h3>
          <div className="flex items-center justify-center md:justify-start gap-1.5 text-gray-400 text-xs md:text-sm mb-3 md:mb-4">
            <MapPin size={12} className="text-gray-400 md:size-[14px]" />
            <span className="truncate">{company.location}, {company.city}</span>
          </div>
        </div>

        <div className="flex items-center justify-center md:justify-start gap-2 md:gap-3 mb-4 md:mb-0">
          <span className="text-sm md:text-base font-bold text-gray-900">{company.averageRating}</span>
          <StarRating value={company.averageRating} />
          <span className="text-sm md:text-base font-bold text-gray-900 ml-1 md:ml-2">{company.totalReviews} Reviews</span>
        </div>
      </div>

      <div className="flex flex-col justify-end items-stretch md:items-end pb-0 md:pb-1">
        <Link 
          to={`/company/${company._id}`}
          className="bg-[#333333] text-white px-6 py-2.5 rounded-md text-sm font-bold hover:bg-black transition-all shadow-sm text-center"
        >
          Detail Review
        </Link>
      </div>
    </div>
  );
};

export default CompanyCard;
