'use client';

import { useState } from 'react';
import { Product } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { X } from 'lucide-react';

interface CreateProductModalProps {
  onClose: () => void;
  onCreate: (product: Omit<Product, 'id' | 'lastUpdated'>) => void;
}

export function CreateProductModal({ onClose, onCreate }: CreateProductModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');

    if (!name.trim()) {
      setError('Product name is required');
      return;
    }

    if (!description.trim()) {
      setError('Description is required');
      return;
    }

    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      setError('Please enter a valid price');
      return;
    }

    if (!stock || isNaN(Number(stock)) || Number(stock) < 0) {
      setError('Please enter a valid stock quantity');
      return;
    }

    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      onCreate({
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        stock: Number(stock),
      });
    } catch (err) {
      setError('Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <div className="p-6 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Create Product</h2>
            <button
              onClick={onClose}
              disabled={loading}
              className="text-muted-foreground hover:text-foreground disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <div className="space-y-3">
            {/* Product Name */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Product Name
              </label>
              <Input
                placeholder="e.g., Wireless Mouse"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                className="bg-secondary/50 border-border focus:border-primary"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Description
              </label>
              <Input
                placeholder="e.g., Ergonomic wireless mouse"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={loading}
                className="bg-secondary/50 border-border focus:border-primary"
              />
            </div>

            {/* Price */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Price
              </label>
              <Input
                type="number"
                placeholder="e.g., 29.99"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                disabled={loading}
                step="0.01"
                min="0"
                className="bg-secondary/50 border-border focus:border-primary"
              />
            </div>

            {/* Initial Stock */}
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Initial Stock
              </label>
              <Input
                type="number"
                placeholder="e.g., 50"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                disabled={loading}
                min="0"
                className="bg-secondary/50 border-border focus:border-primary"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {loading ? 'Creating...' : 'Create Product'}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
