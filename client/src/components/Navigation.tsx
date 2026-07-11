import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

interface NavigationProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Navigation({ cartCount, onCartClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-700 to-amber-800 shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <h1 className="text-2xl font-black text-cream tracking-wider">
              AURA <span className="text-yellow-300">/ </span>COFFEE
            </h1>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/shop">
            <a className="text-cream font-semibold hover:text-yellow-300 transition">Shop</a>
          </Link>
          <Link href="/about">
            <a className="text-cream font-semibold hover:text-yellow-300 transition">About</a>
          </Link>
          <Link href="/story">
            <a className="text-cream font-semibold hover:text-yellow-300 transition">Our Story</a>
          </Link>
        </div>

        {/* Cart Icon */}
        <div className="flex items-center gap-4">
          <button
            onClick={onCartClick}
            className="relative p-2 text-cream hover:text-yellow-300 transition"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-yellow-300 text-orange-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-cream hover:text-yellow-300 transition"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-orange-800 border-t border-orange-700 py-4 px-4 space-y-3">
          <Link href="/shop">
            <a className="block text-cream font-semibold hover:text-yellow-300 transition py-2">
              Shop
            </a>
          </Link>
          <Link href="/about">
            <a className="block text-cream font-semibold hover:text-yellow-300 transition py-2">
              About
            </a>
          </Link>
          <Link href="/story">
            <a className="block text-cream font-semibold hover:text-yellow-300 transition py-2">
              Our Story
            </a>
          </Link>
        </div>
      )}
    </nav>
  );
}
