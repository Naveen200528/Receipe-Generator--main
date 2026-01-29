
import React from 'react';
import { TrashIcon } from './icons';

interface IngredientTagProps {
  ingredient: string;
  onRemove: (ingredient: string) => void;
}

const IngredientTag: React.FC<IngredientTagProps> = ({ ingredient, onRemove }) => {
  return (
    <div className="flex items-center bg-emerald-100 text-emerald-800 text-sm font-medium px-3 py-1.5 rounded-full animate-fade-in-up">
      <span className="mr-2">{ingredient}</span>
      <button
        onClick={() => onRemove(ingredient)}
        className="text-emerald-600 hover:text-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-full transition-colors duration-200"
        aria-label={`Remove ${ingredient}`}
      >
        <TrashIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

export default IngredientTag;
