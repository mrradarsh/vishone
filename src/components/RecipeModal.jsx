import React from 'react';

const RecipeModal = ({ recipe, allRecipes, onRecipeClick, onClose }) => {
    if (!recipe) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>

                <div className="modal-image">
                    <img src={recipe.image} alt={recipe.name} />
                    <div className="modal-badges">
                        <span className="badge-time">⏱ {recipe.totalTime} min</span>
                        <span className="badge-difficulty">{recipe.difficulty}</span>
                    </div>
                </div>

                <div className="modal-body">
                    <h2>{recipe.name}</h2>
                    <p className="description">{recipe.description}</p>

                    {recipe.youtubeUrl && (
                        <a href={recipe.youtubeUrl} target="_blank" rel="noopener noreferrer" className="youtube-btn">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                            </svg>
                            Watch Tutorial
                        </a>
                    )}

                    <div className="modal-grid">
                        <div className="ingredients-section">
                            <h3>Ingredients</h3>
                            <ul>
                                {recipe.ingredients.map((ing, i) => (
                                    <li key={i}>
                                        <span className="amount">{ing.quantity} {ing.unit}</span>
                                        <span className="name">{ing.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="steps-section">
                            <h3>Instructions</h3>
                            <ol>
                                {recipe.steps.map((step, i) => (
                                    <li key={i}>{step}</li>
                                ))}
                            </ol>
                        </div>
                    </div>

                    <div className="nutrition-info">
                        <h3>Nutrition (per serving)</h3>
                        <div className="nutrients">
                            <div className="nutrient">
                                <span className="value">{recipe.nutrition.calories}</span>
                                <span className="label">Calories</span>
                            </div>
                            <div className="nutrient">
                                <span className="value">{recipe.nutrition.protein}g</span>
                                <span className="label">Protein</span>
                            </div>
                            <div className="nutrient">
                                <span className="value">{recipe.nutrition.carbs}g</span>
                                <span className="label">Carbs</span>
                            </div>
                            <div className="nutrient">
                                <span className="value">{recipe.nutrition.fats}g</span>
                                <span className="label">Fats</span>
                            </div>
                        </div>
                    </div>
                    {allRecipes && allRecipes.length > 1 && (
                        <div className="more-recipes">
                            <h3>You might also like</h3>
                            <div className="recipes-scroll">
                                {allRecipes
                                    .filter(r => r.id !== recipe.id)
                                    .map(r => (
                                        <div key={r.id} className="mini-recipe-card" onClick={() => onRecipeClick(r)}>
                                            <img src={r.image} alt={r.name} />
                                            <h4>{r.name}</h4>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecipeModal;
