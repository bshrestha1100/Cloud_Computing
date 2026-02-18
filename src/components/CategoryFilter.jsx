import { categories } from '../data/products';

const CategoryFilter = ({ activeCategory, onCategoryChange }) => {
    return (
        <div className="category-bar">
            <div className="category-scroll">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        className={`category-pill ${activeCategory === cat.id ? 'active' : ''}`}
                        onClick={() => onCategoryChange(cat.id)}
                    >
                        <span className="cat-emoji">{cat.emoji}</span>
                        <span>{cat.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CategoryFilter;
