import React from 'react';

const CategorySection = ({ categories, selectedCategory, onSelectCategory }) => {
    // Convert object to array for mapping
    const categoryList = Object.entries(categories).map(([key, value]) => ({
        id: key,
        ...value
    }));

    return (
        <div className="category-section">
            <div className="category-scroll">
                <button
                    className={`category-chip ${selectedCategory === 'all' ? 'active' : ''}`}
                    onClick={() => onSelectCategory('all')}
                >
                    All
                </button>
                {categoryList.map((cat) => (
                    <button
                        key={cat.id}
                        className={`category-chip ${selectedCategory === cat.id ? 'active' : ''}`}
                        onClick={() => onSelectCategory(cat.id)}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CategorySection;
