import React from 'react';

const RecipeCard = ({ recipe, onClick }) => {
    return (
        <div className="recipe-card" onClick={onClick}>
            <div className="card-image">
                <img src={recipe.image} alt={recipe.name} />
                <span className="badge-diet">{recipe.dietType}</span>
            </div>
            <div className="card-content">
                <div className="card-header">
                    <h3>{recipe.name}</h3>
                    <span className={`difficulty ${recipe.difficulty}`}>{recipe.difficulty}</span>
                </div>
                <div className="card-meta">
                    <span>⏱ {recipe.totalTime} min</span>
                    <span>🔥 {recipe.nutrition.calories} kcal</span>
                </div>
                <div className="card-tags">
                    {recipe.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
