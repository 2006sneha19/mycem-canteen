import { FOOD_CATEGORIES, FoodCategory } from '@/types/canteen';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selectedCategory: FoodCategory;
  onCategoryChange: (category: FoodCategory) => void;
}

/**
 * Category filter pills for the menu page.
 * Allows filtering menu items by food category.
 */
export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {FOOD_CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            'category-pill',
            selectedCategory === category
              ? 'category-pill-active'
              : 'category-pill-inactive'
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
