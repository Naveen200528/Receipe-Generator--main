
import { Recipe } from '../types';

export const generateRecipe = async (ingredients: string[]): Promise<Recipe> => {
  if (ingredients.length === 0) {
    throw new Error("Please add at least one ingredient.");
  }

  // Mock recipe generation based on ingredients
  const mainIngredient = ingredients[0] || 'vegetables';
  const recipeName = `${mainIngredient.charAt(0).toUpperCase() + mainIngredient.slice(1)} Delight`;
  const description = `A delicious and simple dish featuring ${ingredients.join(', ')}. Perfect for a quick meal.`;
  const prepTime = '10 minutes';
  const cookTime = '20 minutes';
  const servings = '2 servings';

  // Use provided ingredients plus some staples
  const recipeIngredients = ingredients.map(ing => ({
    name: ing,
    quantity: '1 unit'
  })).concat([
    { name: 'salt', quantity: 'to taste' },
    { name: 'pepper', quantity: 'to taste' },
    { name: 'oil', quantity: '1 tbsp' }
  ]);

  const instructions = [
    'Heat oil in a pan over medium heat.',
    `Add ${ingredients.join(', ')} and sauté for 5 minutes.`,
    'Season with salt and pepper.',
    'Cook until done, about 15 minutes.',
    'Serve hot and enjoy!'
  ];

  const imageDescription = `A vibrant plate of ${recipeName.toLowerCase()}`;
  const imageUrl = `https://source.unsplash.com/400x300/?${encodeURIComponent(recipeName.toLowerCase())}`;

  const recipeData: Recipe = {
    recipeName,
    description,
    prepTime,
    cookTime,
    servings,
    ingredients: recipeIngredients,
    instructions,
    imageDescription,
    imageUrl
  };

  return recipeData;
};
