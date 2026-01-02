import { useState, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import CategorySection from './components/CategorySection';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import Footer from './components/Footer';
import { APP_DATA } from './data/recipes';

function App() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilters, setActiveFilters] = useState({
        cookingTime: [],
        dietType: [],
        cuisine: []
    });
    const [selectedRecipe, setSelectedRecipe] = useState(null);

    const handleFilterChange = (section, value) => {
        if (section === 'clear') {
            setActiveFilters({ cookingTime: [], dietType: [], cuisine: [] });
            setSelectedCategory('all');
            return;
        }

        setActiveFilters(prev => {
            const current = prev[section];
            const updated = current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value];
            return { ...prev, [section]: updated };
        });
    };

    const filteredRecipes = useMemo(() => {
        return APP_DATA.recipes.filter(recipe => {
            // Category Filter
            if (selectedCategory !== 'all' && recipe.category !== selectedCategory) return false;

            // Text Search
            if (searchQuery && !recipe.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;

            // Filter: Cuisine
            if (activeFilters.cuisine.length > 0 && !activeFilters.cuisine.includes(recipe.cuisine)) return false;

            // Filter: Diet Type
            if (activeFilters.dietType.length > 0 && !activeFilters.dietType.includes(recipe.dietType)) return false;

            // Filter: Cooking Time
            if (activeFilters.cookingTime.length > 0) {
                const time = recipe.totalTime;
                const matchesTime = activeFilters.cookingTime.some(label => {
                    if (label === 'Under 15 minutes') return time < 15;
                    if (label === '15–30 minutes') return time >= 15 && time <= 30;
                    if (label === '30+ minutes') return time > 30;
                    return false;
                });
                if (!matchesTime) return false;
            }

            return true;
        });
    }, [selectedCategory, activeFilters, searchQuery]);

    return (
        <div className="app-container">
            <Header onSearch={setSearchQuery} />

            <main className="main-content">
                <FilterBar
                    filters={APP_DATA.filters}
                    activeFilters={activeFilters}
                    onFilterChange={handleFilterChange}
                />

                <div className="content-area">
                    <CategorySection
                        categories={APP_DATA.categories}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />

                    <div className="recipes-grid">
                        {filteredRecipes.length > 0 ? (
                            filteredRecipes.map(recipe => (
                                <RecipeCard
                                    key={recipe.id}
                                    recipe={recipe}
                                    onClick={() => setSelectedRecipe(recipe)}
                                />
                            ))
                        ) : (
                            <div className="no-results">
                                <h3>No recipes found</h3>
                                <p>Try adjusting your filters.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {selectedRecipe && (
                <RecipeModal
                    recipe={selectedRecipe}
                    allRecipes={APP_DATA.recipes}
                    onRecipeClick={setSelectedRecipe}
                    onClose={() => setSelectedRecipe(null)}
                />
            )}

            <Footer />
        </div>
    );
}

export default App;
