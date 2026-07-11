import { Link } from 'wouter';
import { Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-gradient-to-r from-orange-900 to-amber-900 text-cream py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-black mb-4">
              AURA <span className="text-yellow-300">/ </span>COFFEE
            </h3>
            <p className="text-sm text-orange-100">
              Premium, ethically sourced coffee roasted with care and passion.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop">
                  <a className="hover:text-yellow-300 transition">Shop</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="hover:text-yellow-300 transition">About</a>
                </Link>
              </li>
              <li>
                <Link href="/story">
                  <a className="hover:text-yellow-300 transition">Our Story</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:hello@auracoffee.com" className="hover:text-yellow-300 transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-300 transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-300 transition">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-orange-800 border-orange-700 text-cream placeholder:text-orange-300"
                  required
                />
                <Button
                  type="submit"
                  className="bg-yellow-300 text-orange-900 hover:bg-yellow-400 font-bold"
                >
                  <Mail size={18} />
                </Button>
              </div>
              {subscribed && (
                <p className="text-xs text-yellow-300">Thanks for subscribing!</p>
              )}
            </form>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-orange-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-orange-100 mb-4 md:mb-0">
            © 2026 Aura Coffee. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-orange-800 rounded-full transition"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-orange-800 rounded-full transition"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-orange-800 rounded-full transition"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
