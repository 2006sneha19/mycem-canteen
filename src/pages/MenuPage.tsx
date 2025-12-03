import { useState, useEffect, useMemo } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { FoodCard } from '@/components/menu/FoodCard';
import { CategoryFilter } from '@/components/menu/CategoryFilter';
import { Input } from '@/components/ui/input';
import { MenuItem, FoodCategory } from '@/types/canteen';
import { getMenuItems } from '@/services/api';

// Sample menu data for demo (when backend is not running)
const SAMPLE_MENU: MenuItem[] = [
  { id: 1, name: 'Masala Dosa', description: 'Crispy rice crepe with spiced potato filling', category: 'South Indian', price: 60, image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&h=300&fit=crop', available: true },
  { id: 2, name: 'Idli Sambar', description: 'Soft steamed rice cakes with lentil soup', category: 'South Indian', price: 40, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&h=300&fit=crop', available: true },
  { id: 3, name: 'Veg Biryani', description: 'Fragrant basmati rice with mixed vegetables', category: 'Rice', price: 90, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop', available: true },
  { id: 4, name: 'Paneer Butter Masala', description: 'Cottage cheese in rich tomato gravy', category: 'North Indian', price: 120, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop', available: true },
  { id: 5, name: 'Samosa', description: 'Crispy pastry with spiced potato filling', category: 'Snacks', price: 20, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop', available: true },
  { id: 6, name: 'Masala Chai', description: 'Spiced Indian tea with milk', category: 'Beverages', price: 15, image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400&h=300&fit=crop', available: true },
  { id: 7, name: 'Cold Coffee', description: 'Chilled coffee with milk and ice', category: 'Beverages', price: 50, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop', available: true },
  { id: 8, name: 'Gulab Jamun', description: 'Sweet milk dumplings in sugar syrup', category: 'Dessert', price: 40, image: 'https://images.unsplash.com/photo-1666190094541-7e69eb5ec5e9?w=400&h=300&fit=crop', available: true },
  { id: 9, name: 'Aloo Paratha', description: 'Stuffed wheat bread with spiced potatoes', category: 'Breakfast', price: 45, image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&h=300&fit=crop', available: true },
  { id: 10, name: 'Poha', description: 'Flattened rice with onions and peanuts', category: 'Breakfast', price: 30, image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&h=300&fit=crop', available: true },
  { id: 11, name: 'Chole Bhature', description: 'Spiced chickpeas with fried bread', category: 'North Indian', price: 80, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&h=300&fit=crop', available: true },
  { id: 12, name: 'Vada Pav', description: 'Spiced potato fritter in a bun', category: 'Snacks', price: 25, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop', available: true },
];

/**
 * Menu page showing all available food items.
 * Students can browse, filter, and add items to cart.
 */
const MenuPage = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch menu items on mount
  useEffect(() => {
    const fetchMenu = async () => {
      setIsLoading(true);
      try {
        const items = await getMenuItems(true); // Only available items
        setMenuItems(items.length > 0 ? items : SAMPLE_MENU);
      } catch (error) {
        console.log('Backend not available, using sample data');
        setMenuItems(SAMPLE_MENU);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenu();
  }, []);

  // Filter menu items based on category and search
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [menuItems, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Today's Menu
          </h1>
          <p className="text-muted-foreground">
            Browse our selection and add items to your cart
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filter */}
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Menu Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <FoodCard key={item.id} item={item} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">
              No items found. Try a different search or category.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default MenuPage;
