import { ShoppingCart, Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'wouter';

interface NavigationProps {
  cartCount: number;
  onCartClick: () => void;
  onAIChatClick: () => void;
}

export default function Navigation({ cartCount, onCartClick, onAIChatClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-rose-700 to-rose-900 shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <h1 className="text-2xl font-black text-rose-50 tracking-wider">
              LILY <span className="text-amber-300">/ </span>
            </h1>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/shop">
            <a className="text-rose-50 font-semibold hover:text-amber-300 transition">Shop</a>
          </Link>
          <Link href="/about">
            <a className="text-rose-50 font-semibold hover:text-amber-300 transition">About</a>
          </Link>
          <Link href="/story">
            <a className="text-rose-50 font-semibold hover:text-amber-300 transition">Our Story</a>
          </Link>
        </div>

        {/* AI & Cart Icons */}
        <div className="flex items-center gap-4">
          <button
            onClick={onAIChatClick}
            className="p-2 text-rose-50 hover:text-amber-300 transition"
            aria-label="AI Assistant"
          >
            <Sparkles size={24} />
          </button>
          <button
            onClick={onCartClick}
            className="relative p-2 text-rose-50 hover:text-amber-300 transition"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-amber-300 text-rose-950 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-rose-50 hover:text-amber-300 transition"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-rose-900 border-t border-rose-700 py-4 px-4 space-y-3">
          <Link href="/shop">
            <a className="block text-rose-50 font-semibold hover:text-amber-300 transition py-2">
              Shop
            </a>
          </Link>
          <Link href="/about">
            <a className="block text-rose-50 font-semibold hover:text-amber-300 transition py-2">
              About
            </a>
          </Link>
          <Link href="/story">
            <a className="block text-rose-50 font-semibold hover:text-amber-300 transition py-2">
              Our Story
            </a>
          </Link>
        </div>
      )}
    </nav>
  );
}
