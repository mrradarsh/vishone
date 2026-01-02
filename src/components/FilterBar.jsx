import React from 'react';

const FilterBar = ({ filters, activeFilters, onFilterChange }) => {
    const handleCheckboxChange = (section, value) => {
        onFilterChange(section, value);
    };

    return (
        <aside className="filter-sidebar">
            <div className="filter-header">
                <h3>Filters</h3>
                <button className="clear-filters" onClick={() => onFilterChange('clear')}>Clear all</button>
            </div>

            <div className="filter-group">
                <h4>Cooking Time</h4>
                {filters.cookingTimeRanges.map((range, index) => (
                    <label key={index} className="filter-option">
                        <input
                            type="checkbox"
                            checked={activeFilters.cookingTime.includes(range.label)}
                            onChange={() => handleCheckboxChange('cookingTime', range.label)}
                        />
                        <span>{range.label}</span>
                    </label>
                ))}
            </div>

            <div className="filter-group">
                <h4>Diet Type</h4>
                {filters.dietTypes.map((diet) => (
                    <label key={diet} className="filter-option">
                        <input
                            type="checkbox"
                            checked={activeFilters.dietType.includes(diet)}
                            onChange={() => handleCheckboxChange('dietType', diet)}
                        />
                        <span>{diet}</span>
                    </label>
                ))}
            </div>

            <div className="filter-group">
                <h4>Cuisine</h4>
                {filters.cuisineTypes.map((cuisine) => (
                    <label key={cuisine} className="filter-option">
                        <input
                            type="checkbox"
                            checked={activeFilters.cuisine.includes(cuisine)}
                            onChange={() => handleCheckboxChange('cuisine', cuisine)}
                        />
                        <span>{cuisine}</span>
                    </label>
                ))}
            </div>
        </aside>
    );
};

export default FilterBar;
