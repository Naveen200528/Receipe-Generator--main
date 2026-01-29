
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 my-8">
      <div className="w-16 h-16 border-8 border-dashed rounded-full animate-spin border-emerald-400"></div>
      <p className="text-white text-lg font-medium">Crafting your recipe...</p>
    </div>
  );
};

export default LoadingSpinner;
