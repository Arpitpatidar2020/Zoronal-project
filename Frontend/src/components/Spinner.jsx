import React from 'react';

const Spinner = ({ fullPage = false }) => {
  const loader = (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="w-8 h-8 border-[3px] border-primary/10 border-t-primary rounded-full animate-spin"></div>
      <p className="text-primary text-[10px] font-bold uppercase tracking-widest animate-pulse">Loading</p>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex items-center justify-center">
        {loader}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-10">
      {loader}
    </div>
  );
};

export default Spinner;
