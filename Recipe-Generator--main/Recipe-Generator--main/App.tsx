import React, { useState, useCallback, KeyboardEvent } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import IngredientTag from './components/IngredientTag';
import RecipeCard from './components/RecipeCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { generateRecipe } from './services/geminiServices';
import { Recipe } from './types';
import { PlusIcon, SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'recipe'>('home');
  const [ingredients, setIngredients] = useState<string[]>(['chicken breast', 'garlic', 'tomatoes']);
  const [currentIngredient, setCurrentIngredient] = useState<string>('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleAddIngredient = useCallback(() => {
    const trimmedIngredient = currentIngredient.trim();
    if (trimmedIngredient && !ingredients.includes(trimmedIngredient.toLowerCase())) {
      setIngredients(prev => [...prev, trimmedIngredient.toLowerCase()]);
      setCurrentIngredient('');
      setError('');
    } else if (trimmedIngredient) {
      setError('Ingredient already added or invalid.');
    }
  }, [currentIngredient, ingredients]);
  
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleAddIngredient();
    }
  };

  const handleRemoveIngredient = useCallback((ingredientToRemove: string) => {
    setIngredients(prev => prev.filter(ing => ing !== ingredientToRemove));
  }, []);

  const handleGenerateRecipe = async () => {
    if (ingredients.length === 0) {
      setError("Please add at least one ingredient before generating a recipe.");
      return;
    }
    setIsLoading(true);
    setRecipe(null);
    setError('');
    try {
      const result = await generateRecipe(ingredients);
      setRecipe(result);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    'onion', 'bell peppers', 'cheese', 'rice', 'pasta', 'eggs', 'milk', 'butter',
    'flour', 'sugar', 'carrots', 'potatoes', 'spinach', 'mushrooms', 'beef',
    'shrimp', 'salmon', 'bread', 'yogurt', 'honey', 'lemon', 'basil', 'cumin'
  ];

  const handleAddSuggestion = (suggestion: string) => {
    if (!ingredients.includes(suggestion.toLowerCase())) {
      setIngredients(prev => [...prev, suggestion.toLowerCase()]);
      setError('');
    }
  };

  const possibleDishes = [
    { name: 'Chicken Curry', ingredients: ['chicken breast', 'onion', 'garlic', 'curry powder'] },
    { name: 'Pasta Salad', ingredients: ['pasta', 'tomatoes', 'cheese', 'basil'] },
    { name: 'Vegetable Stir Fry', ingredients: ['bell peppers', 'carrots', 'soy sauce', 'garlic'] },
    { name: 'Beef Stew', ingredients: ['beef', 'potatoes', 'carrots', 'onion'] },
    { name: 'Salmon Teriyaki', ingredients: ['salmon', 'soy sauce', 'sugar', 'ginger'] },
    { name: 'Cheese Omelette', ingredients: ['eggs', 'cheese', 'butter'] },
    { name: 'Chocolate Cake', ingredients: ['flour', 'cocoa powder', 'sugar', 'eggs'] },
    { name: 'Caesar Salad', ingredients: ['lettuce', 'parmesan cheese', 'croutons', 'lemon'] }
  ];

  const getPossibleDishes = () => {
    return possibleDishes.filter(dish =>
      dish.ingredients.every(ing => ingredients.includes(ing.toLowerCase()))
    );
  };

  if (currentPage === 'home') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <Home onStartCooking={() => setCurrentPage('recipe')} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col food-theme font-sans relative overflow-hidden">
      <style>{`
        .text-shadow { text-shadow: 2px 2px 4px rgba(0,0,0,0.4); }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
        .food-theme { background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%); }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 5px rgba(255, 215, 0, 0.5); }
          50% { box-shadow: 0 0 20px rgba(255, 215, 0, 0.8); }
        }
        .hover-glow { transition: all 0.3s ease; }
        .hover-glow:hover { transform: scale(1.05); animation: glow 1.5s infinite; }
      `}</style>
      <Header />
      <main className="flex-grow container mx-auto p-6 flex flex-col items-center relative z-10">
        {/* Back to Home Button */}
        <div className="w-full max-w-2xl mb-6">
          <button
            onClick={() => setCurrentPage('home')}
            className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-3 rounded-xl hover:from-orange-500 hover:to-pink-600 transition-all duration-300 text-shadow hover-glow shadow-lg"
          >
            ← Back to Home
          </button>
        </div>

        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/20">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={currentIngredient}
              onChange={(e) => setCurrentIngredient(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., bell peppers, onion, cheese"
              className="flex-grow bg-white/20 text-white placeholder-white/80 border border-white/40 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 transition-all duration-300 text-lg"
              disabled={isLoading}
            />
            <button
              onClick={handleAddIngredient}
              disabled={isLoading || !currentIngredient.trim()}
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-4 px-8 rounded-xl hover:from-green-500 hover:to-blue-600 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 hover-glow shadow-lg text-lg"
            >
              <PlusIcon className="w-6 h-6" />
              Add Ingredient
            </button>
          </div>

          {ingredients.length > 0 && (
            <div className="mt-8">
              <h3 className="text-white mb-4 font-bold text-2xl text-shadow">Your Ingredients:</h3>
              <div className="flex flex-wrap gap-3">
                {ingredients.map(ing => (
                  <IngredientTag key={ing} ingredient={ing} onRemove={handleRemoveIngredient} />
                ))}
              </div>
            </div>
          )}

          {ingredients.length > 0 && getPossibleDishes().length > 0 && (
            <div className="mt-8">
              <h3 className="text-white mb-4 font-bold text-2xl text-shadow">Possible Dishes:</h3>
              <div className="flex flex-wrap gap-3">
                {getPossibleDishes().map(dish => (
                  <button
                    key={dish.name}
                    onClick={() => {
                      setIngredients(dish.ingredients);
                      setError('');
                    }}
                    disabled={isLoading}
                    className="px-5 py-3 bg-gradient-to-r from-purple-400 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-500 hover:to-pink-600 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 hover-glow shadow-lg text-lg"
                  >
                    {dish.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <h3 className="text-white mb-4 font-bold text-2xl text-shadow">Suggestions:</h3>
            <div className="flex flex-wrap gap-3">
              {suggestions.map(sug => (
                <button
                  key={sug}
                  onClick={() => handleAddSuggestion(sug)}
                  disabled={ingredients.includes(sug.toLowerCase()) || isLoading}
                  className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-medium rounded-lg hover:from-yellow-500 hover:to-orange-600 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 hover-glow shadow-md"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-white/20 pt-8">
            <button
              onClick={handleGenerateRecipe}
              disabled={isLoading || ingredients.length === 0}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-red-400 to-pink-500 text-white font-bold text-xl py-5 px-8 rounded-xl hover:from-red-500 hover:to-pink-600 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 hover-glow shadow-xl"
            >
              <SparklesIcon className="w-7 h-7"/>
              {isLoading ? 'Cooking Up Magic...' : 'Generate Delicious Recipe'}
            </button>
          </div>
        </div>

        {error && <ErrorMessage message={error} />}
        {isLoading && <LoadingSpinner />}
        {recipe && <RecipeCard recipe={recipe} />}
      </main>
      <Footer />
    </div>
  );
};

export default App;
