'use client';

import { useState } from 'react';
import { Product } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { X } from 'lucide-react';

interface StockUpdateModalProps {
  product: Product;
  onClose: () => void;
  onUpdate: (newStock: number) => void;
}

export function StockUpdateModal({ product, onClose, onUpdate }: StockUpdateModalProps) {
  const [isIncrease, setIsIncrease] = useState(true);
  const [quantity, setQuantity] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    setError('');

    if (!quantity || isNaN(Number(quantity)) || Number(quantity) <= 0) {
      setError('Please enter a valid quantity');
      return;
    }

    const quantityNum = Number(quantity);
    let newStock = product.stock;

    if (isIncrease) {
      newStock += quantityNum;
    } else {
      if (quantityNum > product.stock) {
        setError('Cannot decrease stock below 0');
        return;
      }
      newStock -= quantityNum;
    }

    onUpdate(newStock);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <div className="p-6 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Update Stock</h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Product Info */}
          <div className="p-4 rounded-lg bg-secondary/30 border border-border">
            <p className="font-medium text-foreground">{product.name}</p>
            <p className="text-sm text-muted-foreground">Current stock: {product.stock}</p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex gap-2">
            <Button
              variant={isIncrease ? 'default' : 'outline'}
              onClick={() => setIsIncrease(true)}
              className={isIncrease ? 'flex-1 bg-primary hover:bg-primary/90' : 'flex-1'}
            >
              Increase
            </Button>
            <Button
              variant={!isIncrease ? 'default' : 'outline'}
              onClick={() => setIsIncrease(false)}
              className={!isIncrease ? 'flex-1 bg-primary hover:bg-primary/90' : 'flex-1'}
            >
              Decrease
            </Button>
          </div>

          {/* Quantity Input */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Quantity
            </label>
            <Input
              type="number"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min="1"
              className="bg-secondary/50 border-border focus:border-primary"
            />
          </div>

          {/* Reason Input */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Reason (Optional)
            </label>
            <Input
              placeholder="e.g., Received shipment, Inventory count"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="bg-secondary/50 border-border focus:border-primary"
            />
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
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Update Stock
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
