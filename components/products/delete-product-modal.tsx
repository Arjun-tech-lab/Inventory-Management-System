'use client';

import { Product } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlertCircle, X } from 'lucide-react';

interface DeleteProductModalProps {
  product: Product;
  onClose: () => void;
  onDelete: () => void;
}

export function DeleteProductModal({ product, onClose, onDelete }: DeleteProductModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <div className="p-6 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Delete Product</h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Alert */}
          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-destructive">Confirm Deletion</p>
              <p className="text-sm text-destructive/80 mt-1">
                This action cannot be undone. The product will be permanently removed from inventory.
              </p>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4 rounded-lg bg-secondary/30 border border-border">
            <p className="font-medium text-foreground">{product.name}</p>
            <p className="text-sm text-muted-foreground">{product.description}</p>
            <p className="text-sm text-muted-foreground mt-2">Current Stock: {product.stock}</p>
          </div>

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
              onClick={onDelete}
              className="flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              Delete Product
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
