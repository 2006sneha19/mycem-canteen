import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, ImagePlus } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createMenuItem, DEFAULT_FOOD_IMAGE, uploadImage } from '@/services/api';
import { FOOD_CATEGORIES } from '@/types/canteen';
import { toast } from '@/hooks/use-toast';

/**
 * Admin page for adding new menu items.
 */
const AdminAddItem = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    image: '',
  });

  // NEW: File upload logic (no UI style changes)
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, category: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast({ title: 'Name is required', variant: 'destructive' });
      return;
    }
    if (!formData.category) {
      toast({ title: 'Category is required', variant: 'destructive' });
      return;
    }
    if (!formData.price || Number(formData.price) <= 0) {
      toast({ title: 'Valid price is required', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);

    try {
      let imageUrl: string | undefined = formData.image.trim() || undefined;

      // If a file is selected, upload it
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      await createMenuItem({
        name: formData.name.trim(),
        description: formData.description.trim() || undefined,
        category: formData.category,
        price: Number(formData.price),
        image: imageUrl,
        available: true,
      });

      toast({
        title: 'Item added successfully! 🎉',
        description: `${formData.name} has been added to the menu.`,
      });

      navigate('/admin/manage-items');
    } catch (error) {
      console.error('Failed to add item:', error);
      toast({
        title: 'Failed to add item',
        description: 'Please check your connection or try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const previewImage =
    (imageFile ? URL.createObjectURL(imageFile) : formData.image.trim()) ||
    DEFAULT_FOOD_IMAGE;

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Add New Item
        </h1>
        <p className="text-muted-foreground">
          Add a new food item to your menu
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-5xl">
        <Card>
          <CardHeader>
            <CardTitle>Item Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="e.g., Masala Dosa"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe the dish..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {FOOD_CATEGORIES.filter((c) => c !== 'All').map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price (₹) *</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min="1"
                  placeholder="e.g., 60"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Same UI → we only add file handling behind */}
              <div className="space-y-2">
                <Label htmlFor="image">Image URL (optional)</Label>
                <Input
                  id="image"
                  name="image"
                  placeholder="https://example.com/image.jpg"
                  value={formData.image}
                  onChange={handleChange}
                />

                {/* Hidden style-matching file picker */}
                <Input
                  id="imageFile"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                />
                
                <p className="text-xs text-muted-foreground">
                  You can paste a URL or upload a file — file will be used if selected.
                </p>
              </div>

              <Button
                type="submit"
                variant="hero"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Adding Item...
                  </>
                ) : (
                  'Add Item'
                )}
              </Button>

            </form>
          </CardContent>
        </Card>

        {/* No UI change here */}
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="food-card">
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl bg-secondary">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = DEFAULT_FOOD_IMAGE;
                  }}
                />
              </div>
              <div className="p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {formData.name || 'Item Name'}
                  </h3>
                  <span className="shrink-0 font-display text-lg font-bold text-primary">
                    ₹{formData.price || '0'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {formData.category || 'Category'}
                </p>
                {formData.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {formData.description}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </AdminLayout>
  );
};

export default AdminAddItem;
