import { useState } from 'react';
import { useRoute, Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';
import { ChevronLeft, ShoppingCart } from 'lucide-react';

export default function ProductDetail() {
  const [match, params] = useRoute('/product/:id');
  const productId = params?.id ? parseInt(params.id) : null;
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string>('standard');
  const [isAdding, setIsAdding] = useState(false);

  const { data: product, isLoading } = trpc.products.getById.useQuery(
    { id: productId || 0 },
    { enabled: !!productId }
  );

  const addToCartMutation = trpc.cart.addItem.useMutation();

  const handleAddToCart = async () => {
    if (!product) return;
    setIsAdding(true);
    try {
      await addToCartMutation.mutateAsync({
        productId: product.id,
        quantity,
        variantOption: product.variantOptions ? selectedOption : undefined,
      });
      // Reset form
      setQuantity(1);
      setSelectedOption('standard');
      // Show success message
      alert('Added to cart!');
    } catch (error) {
      alert('Failed to add to cart');
    } finally {
      setIsAdding(false);
    }
  };

  if (!match) return null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-rose-50 py-12 flex items-center justify-center">
        <p className="text-lg text-rose-700">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-rose-50 py-12">
        <div className="container mx-auto px-4">
          <Link href="/shop">
            <a className="flex items-center gap-2 text-rose-700 hover:text-rose-950 mb-8">
              <ChevronLeft size={20} />
              Back to Shop
            </a>
          </Link>
          <p className="text-lg text-rose-700">Product not found</p>
        </div>
      </div>
    );
  }

  const variantOptions = product.variantOptions ? JSON.parse(product.variantOptions) : [];

  return (
    <div className="min-h-screen bg-rose-50 py-12">
      <div className="container mx-auto px-4">
        {/* Back Link */}
        <Link href="/shop">
          <a className="flex items-center gap-2 text-rose-700 hover:text-rose-950 mb-8">
            <ChevronLeft size={20} />
            Back to Shop
          </a>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          {product.imageUrl && (
            <div className="flex items-center justify-center bg-rose-100 rounded-lg overflow-hidden h-96">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-5xl font-black text-rose-950 mb-2">{product.name}</h1>
              {product.finish && (
                <p className="text-lg text-rose-600 font-semibold">
                  {product.finish.charAt(0).toUpperCase() + product.finish.slice(1)} Finish
                </p>
              )}
            </div>

            <p className="text-2xl font-bold text-rose-950">
              ${(product.price / 100).toFixed(2)}
            </p>

            <p className="text-lg text-rose-700">{product.description}</p>

            {product.keyIngredients && (
              <Card className="border-rose-200">
                <CardHeader>
                  <CardTitle className="text-rose-950">Key Ingredients</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-rose-700">{product.keyIngredients}</p>
                </CardContent>
              </Card>
            )}

            {/* Product Options */}
            {variantOptions.length > 0 && (
              <div>
                <label className="block text-lg font-bold text-rose-950 mb-3">
                  Select Option
                </label>
                <div className="space-y-2">
                  {variantOptions.map((option: string) => (
                    <label key={option} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="option"
                        value={option}
                        checked={selectedOption === option}
                        onChange={(e) => setSelectedOption(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-rose-700 font-medium">
                        {option.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <label className="block text-lg font-bold text-rose-950 mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 bg-rose-200 hover:bg-rose-300 text-rose-950 font-bold rounded transition"
                >
                  −
                </button>
                <span className="text-2xl font-bold text-rose-950 w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 bg-rose-200 hover:bg-rose-300 text-rose-950 font-bold rounded transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="w-full bg-rose-700 hover:bg-rose-900 text-rose-50 font-bold text-lg py-6 rounded-lg flex items-center justify-center gap-2 transition"
            >
              <ShoppingCart size={24} />
              {isAdding ? 'Adding...' : 'Add to Cart'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
