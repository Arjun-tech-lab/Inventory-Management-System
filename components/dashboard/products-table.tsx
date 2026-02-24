'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  updatedAt: string;
}

export function ProductsTable() {
  const { role } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        setProducts([]);
        setLoading(false);
        return;
      }

      const res = await fetch('http://localhost:8000/api/products', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        console.error('API Error:', res.status);
        setProducts([]);
        setLoading(false);
        return;
      }

      const data = await res.json();

      // 🔥 Critical safety check
      if (Array.isArray(data)) {
        setProducts(data);
      } else if (Array.isArray(data.products)) {
        setProducts(data.products);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error('Fetch failed:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await fetch(`http://localhost:8000/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStockColor = (stock: number) => {
    if (stock === 0) return 'text-destructive';
    if (stock < 10) return 'text-orange-600';
    return 'text-green-600';
  };

  if (loading) {
    return <p className="p-4 text-muted-foreground">Loading products...</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
              Product Name
            </th>
            <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
              Description
            </th>
            <th className="text-right py-3 px-4 font-semibold text-sm text-muted-foreground">
              Price
            </th>
            <th className="text-center py-3 px-4 font-semibold text-sm text-muted-foreground">
              Current Stock
            </th>
            <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
              Last Updated
            </th>
            {role === 'ADMIN' && (
              <th className="text-center py-3 px-4 font-semibold text-sm text-muted-foreground">
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {Array.isArray(products) &&
            products.map((product) => (
              <tr
                key={product._id}
                className="border-b border-border hover:bg-secondary/30 transition-colors"
              >
                <td className="py-4 px-4">
                  <span className="font-medium text-foreground">
                    {product.name}
                  </span>
                </td>

                <td className="py-4 px-4">
                  <span className="text-sm text-muted-foreground">
                    {product.description}
                  </span>
                </td>

                <td className="py-4 px-4 text-right">
                  <span className="font-medium text-foreground">
                    {formatPrice(product.price)}
                  </span>
                </td>

                <td className="py-4 px-4 text-center">
                  <span
                    className={`font-semibold ${getStockColor(product.stock)}`}
                  >
                    {product.stock}
                  </span>
                </td>

                <td className="py-4 px-4">
                  <span className="text-sm text-muted-foreground">
                    {formatDate(product.updatedAt)}
                  </span>
                </td>

                {role === 'ADMIN' && (
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => handleDelete(product._id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}