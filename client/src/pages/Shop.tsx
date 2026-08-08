import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';
import { ShoppingCart } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  finish: string | null;
  keyIngredients: string | null;
  variantOptions: string | null;
  imageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface ShopProps {
  onAddToCart?: (productId: number) => void;
}

export default function Shop({ onAddToCart }: ShopProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { data: products = [], isLoading } = trpc.products.list.useQuery();

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p: Product) => p.category === selectedCategory);

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'skincare', label: 'Skincare' },
    { value: 'cosmetics', label: 'Cosmetics' },
    { value: 'accessory', label: 'Accessories' },
  ];

  return (
    <div className="min-h-screen bg-rose-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-black text-rose-950 mb-4">
            Shop LILY
          </h1>
          <p className="text-xl text-rose-700">
            Discover our carefully curated selection of premium skincare and cosmetics
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === cat.value
                  ? 'bg-rose-700 text-rose-50'
                  : 'bg-white text-rose-700 border-2 border-rose-700 hover:bg-rose-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-lg text-rose-700">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-rose-700">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product: Product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <a>
                  <Card className="h-full hover:shadow-xl transition transform hover:scale-105 cursor-pointer border-rose-200 bg-white">
                    {/* Product Image */}
                    {product.imageUrl && (
                      <div className="relative w-full h-64 overflow-hidden rounded-t-lg bg-rose-100">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <CardHeader>
                      <CardTitle className="text-rose-950">{product.name}</CardTitle>
                      {product.finish && (
                        <CardDescription className="text-rose-600">
                          {product.finish.charAt(0).toUpperCase() + product.finish.slice(1)} Finish
                        </CardDescription>
                      )}
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-rose-700 text-sm line-clamp-2">
                        {product.description}
                      </p>

                      {product.keyIngredients && (
                        <div>
                          <p className="text-xs font-semibold text-rose-600 mb-1">Key Ingredients:</p>
                          <p className="text-sm text-rose-700">{product.keyIngredients}</p>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t border-rose-200">
                        <span className="text-2xl font-bold text-rose-950">
                          ${(product.price / 100).toFixed(2)}
                        </span>
                        <Button
                          onClick={(e) => {
                            e.preventDefault();
                            onAddToCart?.(product.id);
                          }}
                          className="bg-rose-700 hover:bg-rose-900 text-rose-50"
                        >
                          <ShoppingCart size={18} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
