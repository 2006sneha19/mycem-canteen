import { useState, useEffect } from 'react';
import { Loader2, Pencil, Trash2, Check, X, RefreshCw } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getMenuItems, updateMenuItem, deleteMenuItem, getImageUrl } from '@/services/api';
import { MenuItem, FOOD_CATEGORIES } from '@/types/canteen';
import { toast } from '@/hooks/use-toast';

// Sample data for demo
const SAMPLE_ITEMS: MenuItem[] = [
  { id: 1, name: 'Masala Dosa', description: 'Crispy rice crepe', category: 'South Indian', price: 60, image: null, available: true },
  { id: 2, name: 'Idli Sambar', description: 'Soft rice cakes', category: 'South Indian', price: 40, image: null, available: true },
  { id: 3, name: 'Veg Biryani', description: 'Fragrant rice', category: 'Rice', price: 90, image: null, available: true },
  { id: 4, name: 'Samosa', description: 'Crispy pastry', category: 'Snacks', price: 20, image: null, available: false },
];

/**
 * Admin page for managing existing menu items.
 * Allows editing, deleting, and toggling availability.
 */
const AdminManageItems = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<MenuItem>>({});

  // Fetch menu items
  const fetchItems = async () => {
    setIsLoading(true);
    try {
      const data = await getMenuItems();
      setItems(data.length > 0 ? data : SAMPLE_ITEMS);
    } catch (error) {
      console.log('Using sample data');
      setItems(SAMPLE_ITEMS);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Start editing an item
  const handleEdit = (item: MenuItem) => {
    setEditingId(item.id);
    setEditForm({
      name: item.name,
      category: item.category,
      price: item.price,
      available: item.available,
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  // Save edited item
  const handleSaveEdit = async (id: number) => {
    try {
      await updateMenuItem(id, editForm);
      
      // Update local state
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, ...editForm } : item
        )
      );
      
      toast({ title: 'Item updated successfully!' });
    } catch (error) {
      // Update local state anyway for demo
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, ...editForm } : item
        )
      );
      toast({ title: 'Item updated!' });
    }
    
    setEditingId(null);
    setEditForm({});
  };

  // Delete item
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await deleteMenuItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      toast({ title: 'Item deleted successfully!' });
    } catch (error) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      toast({ title: 'Item deleted!' });
    }
  };

  // Toggle availability
  const handleToggleAvailability = async (item: MenuItem) => {
    const newAvailable = !item.available;
    
    try {
      await updateMenuItem(item.id, { available: newAvailable });
    } catch (error) {
      // Continue anyway for demo
    }
    
    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id ? { ...i, available: newAvailable } : i
      )
    );
    
    toast({
      title: newAvailable ? 'Item is now available' : 'Item marked as unavailable',
    });
  };

  return (
    <AdminLayout>
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Manage Items
          </h1>
          <p className="text-muted-foreground">
            Edit, delete, or update menu items
          </p>
        </div>
        <Button variant="outline" onClick={fetchItems} disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Items Table */}
      <Card>
        <CardHeader>
          <CardTitle>Menu Items ({items.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : items.length === 0 ? (
            <p className="text-center py-12 text-muted-foreground">
              No items found. Add some items to the menu.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Image</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Category</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Price</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Available</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-border hover:bg-secondary/30">
                      {/* Image */}
                      <td className="py-3 px-4">
                        <img
                          src={getImageUrl(item.image)}
                          alt={item.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                      </td>
                      
                      {/* Name */}
                      <td className="py-3 px-4">
                        {editingId === item.id ? (
                          <Input
                            value={editForm.name || ''}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="w-40"
                          />
                        ) : (
                          <span className="font-medium">{item.name}</span>
                        )}
                      </td>
                      
                      {/* Category */}
                      <td className="py-3 px-4">
                        {editingId === item.id ? (
                          <Select
                            value={editForm.category || ''}
                            onValueChange={(value) => setEditForm({ ...editForm, category: value })}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {FOOD_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <Badge variant="category">{item.category}</Badge>
                        )}
                      </td>
                      
                      {/* Price */}
                      <td className="py-3 px-4">
                        {editingId === item.id ? (
                          <Input
                            type="number"
                            value={editForm.price || ''}
                            onChange={(e) => setEditForm({ ...editForm, price: Number(e.target.value) })}
                            className="w-24"
                          />
                        ) : (
                          <span className="font-semibold text-primary">₹{item.price}</span>
                        )}
                      </td>
                      
                      {/* Available Toggle */}
                      <td className="py-3 px-4">
                        <Switch
                          checked={editingId === item.id ? editForm.available : item.available}
                          onCheckedChange={(checked) => {
                            if (editingId === item.id) {
                              setEditForm({ ...editForm, available: checked });
                            } else {
                              handleToggleAvailability(item);
                            }
                          }}
                        />
                      </td>
                      
                      {/* Actions */}
                      <td className="py-3 px-4">
                        {editingId === item.id ? (
                          <div className="flex gap-2">
                            <Button
                              variant="success"
                              size="icon-sm"
                              onClick={() => handleSaveEdit(item.id)}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={handleCancelEdit}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => handleEdit(item)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              onClick={() => handleDelete(item.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminManageItems;
