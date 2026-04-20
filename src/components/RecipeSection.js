import React from 'react';
import RecipeCard from './RecipeCard';
import './RecipeSection.css';

const RecipeSection = () => {
  const recipes = [
    {
      id: 1,
      title: 'Pasta',
      description: 'Classic Italian dish',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Burger',
      description: 'Juicy and flavorful',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Salad',
      description: 'Healthy and fresh',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop'
    }
  ];

  return (
    <div className="recipe-section">
      <h2 className="section-title">Popular Recipes</h2>
      <div className="recipes-container">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            title={recipe.title}
            description={recipe.description}
            image={recipe.image}
          />
        ))}
      </div>
    </div>
  );
};

export default RecipeSection;
