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
  roastLevel: string | null;
  tastingNotes: string | null;
  grindOptions: string | null;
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
    { value: 'blend', label: 'Blends' },
    { value: 'single-origin', label: 'Single Origins' },
    { value: 'accessory', label: 'Accessories' },
  ];

  return (
    <div className="min-h-screen bg-cream py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-black text-orange-900 mb-4">
            Shop Aura Coffee
          </h1>
          <p className="text-xl text-orange-700">
            Discover our carefully curated selection of premium coffees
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
                  ? 'bg-orange-700 text-cream'
                  : 'bg-white text-orange-700 border-2 border-orange-700 hover:bg-orange-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-lg text-orange-700">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-orange-700">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product: Product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <a>
                  <Card className="h-full hover:shadow-xl transition transform hover:scale-105 cursor-pointer border-orange-200 bg-white">
                    {/* Product Image */}
                    {product.imageUrl && (
                      <div className="relative w-full h-64 overflow-hidden rounded-t-lg bg-orange-100">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <CardHeader>
                      <CardTitle className="text-orange-900">{product.name}</CardTitle>
                      {product.roastLevel && (
                        <CardDescription className="text-orange-600">
                          {product.roastLevel.charAt(0).toUpperCase() + product.roastLevel.slice(1)} Roast
                        </CardDescription>
                      )}
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-orange-700 text-sm line-clamp-2">
                        {product.description}
                      </p>

                      {product.tastingNotes && (
                        <div>
                          <p className="text-xs font-semibold text-orange-600 mb-1">Tasting Notes:</p>
                          <p className="text-sm text-orange-700">{product.tastingNotes}</p>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t border-orange-200">
                        <span className="text-2xl font-bold text-orange-900">
                          ${(product.price / 100).toFixed(2)}
                        </span>
                        <Button
                          onClick={(e) => {
                            e.preventDefault();
                            onAddToCart?.(product.id);
                          }}
                          className="bg-orange-700 hover:bg-orange-800 text-cream"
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
