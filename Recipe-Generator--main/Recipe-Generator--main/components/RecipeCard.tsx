
import React from 'react';
import { Recipe } from '../types';
import { TimeIcon, UsersIcon } from './icons';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up w-full mt-8">
      {recipe.imageUrl && (
        <img src={recipe.imageUrl} alt={recipe.recipeName} className="w-full h-64 object-cover" />
      )}
      <div className="p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">{recipe.recipeName}</h2>
        <p className="text-slate-600 mb-6">{recipe.description}</p>
        
        <div className="flex flex-wrap gap-4 sm:gap-6 mb-6 text-slate-700">
            <div className="flex items-center gap-2">
                <TimeIcon className="w-5 h-5 text-emerald-500" />
                <span><strong>Prep:</strong> {recipe.prepTime}</span>
            </div>
            <div className="flex items-center gap-2">
                <TimeIcon className="w-5 h-5 text-emerald-500" />
                <span><strong>Cook:</strong> {recipe.cookTime}</span>
            </div>
             <div className="flex items-center gap-2">
                <UsersIcon className="w-5 h-5 text-emerald-500" />
                <span><strong>Serves:</strong> {recipe.servings}</span>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4 border-b-2 border-emerald-300 pb-2">Ingredients</h3>
                <ul className="space-y-2 list-disc list-inside text-slate-600">
                {recipe.ingredients.map((ing, index) => (
                    <li key={index}>
                    <span className="font-semibold">{ing.quantity}</span> {ing.name}
                    </li>
                ))}
                </ul>
            </div>
            <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4 border-b-2 border-emerald-300 pb-2">Instructions</h3>
                <ol className="space-y-4 text-slate-600">
                {recipe.instructions.map((step, index) => (
                    <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 mr-3 mt-1 w-6 h-6 bg-emerald-500 text-white text-sm font-bold rounded-full flex items-center justify-center">{index + 1}</span>
                    <span>{step}</span>
                    </li>
                ))}
                </ol>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
