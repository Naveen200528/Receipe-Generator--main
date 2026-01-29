import React from 'react';
import { SparklesIcon, ChefHatIcon } from './icons';

interface HomeProps {
  onStartCooking: () => void;
}

const Home: React.FC<HomeProps> = ({ onStartCooking }) => {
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
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse-custom { animation: pulse 2s ease-in-out infinite; }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 5px rgba(255, 215, 0, 0.5); }
          50% { box-shadow: 0 0 20px rgba(255, 215, 0, 0.8); }
        }
        .hover-glow { transition: all 0.3s ease; }
        .hover-glow:hover { transform: scale(1.05); animation: glow 1.5s infinite; }
      `}</style>

      <main className="flex-grow container mx-auto p-6 flex flex-col items-center justify-center relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="mb-12 animate-fade-in-up">
            <div className="flex justify-center mb-6 animate-float">
              <ChefHatIcon className="w-24 h-24 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-shadow">
              Welcome to Recipe Genie
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 text-shadow max-w-3xl mx-auto">
              Discover delicious recipes using AI! Simply add your ingredients and let our smart system generate personalized meal ideas powered by Gemini AI.
            </p>
            <button
              onClick={onStartCooking}
              className="bg-gradient-to-r from-red-400 to-pink-500 text-white font-bold text-xl py-4 px-8 rounded-xl hover:from-red-500 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 animate-pulse-custom hover-glow shadow-xl"
            >
              <SparklesIcon className="w-6 h-6 inline mr-2" />
              Start Cooking
            </button>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 animate-fade-in-up hover-glow cursor-pointer" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl mb-4">🥕</div>
              <h3 className="text-xl font-semibold text-white mb-2 text-shadow">Easy Ingredient Input</h3>
              <p className="text-white/80">Add your available ingredients with our intuitive interface</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 animate-fade-in-up hover-glow cursor-pointer" style={{ animationDelay: '0.4s' }}>
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-semibold text-white mb-2 text-shadow">Smart AI Suggestions</h3>
              <p className="text-white/80">Get intelligent ingredient suggestions based on your preferences</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 animate-fade-in-up hover-glow cursor-pointer" style={{ animationDelay: '0.6s' }}>
              <div className="text-4xl mb-4">🍽️</div>
              <h3 className="text-xl font-semibold text-white mb-2 text-shadow">Possible Dish Detection</h3>
              <p className="text-white/80">See what dishes you can make with your current ingredients</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 animate-fade-in-up hover-glow cursor-pointer" style={{ animationDelay: '0.8s' }}>
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-white mb-2 text-shadow">Instant Recipe Generation</h3>
              <p className="text-white/80">Generate complete recipes with instructions in seconds</p>
            </div>
          </div>

          {/* How It Works */}
          <div className="mt-16 animate-fade-in-up" style={{ animationDelay: '1s' }}>
            <h2 className="text-3xl font-bold text-white mb-8 text-shadow">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center hover-glow cursor-pointer">
                <div className="bg-gradient-to-r from-orange-400 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 text-shadow">Add Ingredients</h3>
                <p className="text-white/80">Enter or select the ingredients you have available</p>
              </div>
              <div className="text-center hover-glow cursor-pointer">
                <div className="bg-gradient-to-r from-orange-400 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 text-shadow">Choose Dish</h3>
                <p className="text-white/80">Pick from suggested dishes or let AI create something new</p>
              </div>
              <div className="text-center hover-glow cursor-pointer">
                <div className="bg-gradient-to-r from-orange-400 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 text-shadow">Get Recipe</h3>
                <p className="text-white/80">Receive a complete recipe with step-by-step instructions</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
