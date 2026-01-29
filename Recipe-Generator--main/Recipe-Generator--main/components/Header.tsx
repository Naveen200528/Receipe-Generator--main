
import React from 'react';
import { ChefHatIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 sm:p-6 text-white">
      <div className="flex items-center justify-center gap-3">
        <ChefHatIcon className="w-10 h-10 text-amber-300" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-shadow">
          Recipe Genie
        </h1>
      </div>
      <p className="mt-2 text-lg sm:text-xl text-slate-200">
        What culinary magic shall we conjure today?
      </p>
    </header>
  );
};

export default Header;
