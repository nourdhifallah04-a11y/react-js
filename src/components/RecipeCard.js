import React from 'react';
import './RecipeCard.css';

const RecipeCard = ({ image, title, description }) => {
  return (
    <div className="recipe-card">
      <div className="recipe-image" style={{ backgroundImage: `url(${image})` }}></div>
      <h3 className="recipe-title">{title}</h3>
      <p className="recipe-description">{description}</p>
    </div>
  );
};

export default RecipeCard;
