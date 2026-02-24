'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Boxes, AlertCircle } from 'lucide-react';

interface StatsCardsProps {
  totalProducts: number;
  totalStock: number;
  lowStockItems: number;
}

export function StatsCards({ totalProducts, totalStock, lowStockItems }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="border-0 shadow-sm bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Products
            </CardTitle>
            <Package className="w-4 h-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground">{totalProducts}</div>
          <p className="text-xs text-muted-foreground mt-2">
            Active products in inventory
          </p>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Stock Items
            </CardTitle>
            <Boxes className="w-4 h-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground">{totalStock}</div>
          <p className="text-xs text-muted-foreground mt-2">
            Items available across all products
          </p>
        </CardContent>
      </Card>

      <Card className={`border-0 shadow-sm ${lowStockItems > 0 ? 'bg-destructive/5' : 'bg-card'}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Low Stock Items
            </CardTitle>
            <AlertCircle className={`w-4 h-4 ${lowStockItems > 0 ? 'text-destructive' : 'text-primary'}`} />
          </div>
        </CardHeader>
        <CardContent>
          <div className={`text-3xl font-bold ${lowStockItems > 0 ? 'text-destructive' : 'text-foreground'}`}>
            {lowStockItems}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Products with less than 10 items
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
