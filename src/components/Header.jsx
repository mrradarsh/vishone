import React from 'react';

const Header = ({ onSearch }) => {
    return (
        <header className="app-header">
            <div className="logo-container">
                <span className="logo-text">Recipeze</span>
            </div>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search for recipes..."
                    onChange={(e) => onSearch(e.target.value)}
                />
            </div>
        </header>
    );
};

export default Header;
