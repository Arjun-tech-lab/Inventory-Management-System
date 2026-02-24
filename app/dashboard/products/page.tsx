'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { StockUpdateModal } from '@/components/products/stock-update-modal';
import { CreateProductModal } from '@/components/products/create-product-modal';
import { DeleteProductModal } from '@/components/products/delete-product-modal';
import { useRouter } from "next/navigation";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  updatedAt: string;
  product:string;
  
}

export default function ProductsPage() {
   const router = useRouter();
  const { role, loading } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [updateStockProduct, setUpdateStockProduct] = useState<Product | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  // 🔥 Fetch Products from Backend
  const fetchProducts = async () => {
  try {
    const res = await fetch('http://localhost:8000/api/products', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    // ✅ CHECK FIRST
    if (res.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      router.push("/auth");
      return;
    }

    const data = await res.json(); // ✅ AFTER CHECK

    if (Array.isArray(data)) {
      setProducts(data);
    } else if (Array.isArray(data.products)) {
      setProducts(data.products);
    } else {
      setProducts([]);
    }

  } catch (err) {
    console.error(err);
    setProducts([]);
  }
};

  useEffect(() => {
    if (token) fetchProducts();
  }, [token]);

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  const getStockColor = (stock: number) => {
    if (stock === 0) return 'text-destructive';
    if (stock < 10) return 'text-orange-600';
    return 'text-green-600';
  };

  // 🔥 UPDATE STOCK (PUT)
  const handleUpdateStock = async (newStock: number) => {
    if (!updateStockProduct) return;

    await fetch(`http://localhost:8000/api/products/${updateStockProduct._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ stock: newStock }),
    });

    setUpdateStockProduct(null);
    fetchProducts();
  };

  // 🔥 DELETE PRODUCT (DELETE)
  const handleDeleteProduct = async () => {
    if (!deleteProduct) return;

    await fetch(`http://localhost:8000/api/products/${deleteProduct._id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setDeleteProduct(null);
    fetchProducts();
  };

  // 🔥 CREATE PRODUCT (POST)
  const handleCreateProduct = async (newProduct: Omit<Product, '_id' | 'updatedAt'>) => {
    await fetch('http://localhost:8000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newProduct),
    });

    setCreateModalOpen(false);
    fetchProducts();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground mt-2">
            Manage your inventory products
          </p>
        </div>

        {role === 'ADMIN' && (
          <Button onClick={() => setCreateModalOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Create Product
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="pt-6">
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Products</CardTitle>
          <CardDescription>
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-8">
              <p>No products found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
  <thead>
    <tr className="border-b border-border">
      <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
        Name
      </th>
      <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
        Description
      </th>
      <th className="text-right py-3 px-4 font-semibold text-sm text-muted-foreground">
        Price
      </th>
      <th className="text-center py-3 px-4 font-semibold text-sm text-muted-foreground">
        Stock
      </th>
      <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
        Last Updated
      </th>
      <th className="text-center py-3 px-4 font-semibold text-sm text-muted-foreground">
        Actions
      </th>
    </tr>
  </thead>

  <tbody>
    {filteredProducts.map((product) => (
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
          <span className={`font-semibold ${getStockColor(product.stock)}`}>
            {product.stock}
          </span>
        </td>

        <td className="py-4 px-4">
          <span className="text-sm text-muted-foreground">
            {formatDate(product.updatedAt)}
          </span>
        </td>

        <td className="py-4 px-4">
          <div className="flex items-center justify-center gap-2">
            {(role === 'ADMIN' || role === 'STAFF') && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary hover:bg-primary/10"
                onClick={() => setUpdateStockProduct(product)}
              >
                <Edit2 className="w-4 h-4" />
              </Button>
            )}

            {role === 'ADMIN' && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive hover:bg-destructive/10"
                onClick={() => setDeleteProduct(product)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </td>
      </tr>
    ))}
  </tbody>
</table>
            </div>
          )}
        </CardContent>
      </Card>

      {updateStockProduct && (
        <StockUpdateModal
          product={updateStockProduct}
          onClose={() => setUpdateStockProduct(null)}
          onUpdate={handleUpdateStock}
        />
      )}

      {createModalOpen && (
        <CreateProductModal
          onClose={() => setCreateModalOpen(false)}
          onCreate={handleCreateProduct}
        />
      )}

      {deleteProduct && (
        <DeleteProductModal
          product={deleteProduct}
          onClose={() => setDeleteProduct(null)}
          onDelete={handleDeleteProduct}
        />
      )}
    </div>
  );
}