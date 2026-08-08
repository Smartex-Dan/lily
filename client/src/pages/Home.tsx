import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/pexels-alena-chuyankova-280716561-13002987.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Geometric Shapes */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full border-2 border-amber-300 opacity-20"></div>
          <div className="absolute bottom-32 right-20 w-48 h-48 rounded-full border-2 border-rose-300 opacity-15"></div>
          <div className="absolute top-1/2 left-1/3 w-40 h-40 rounded-3xl border-2 border-rose-100 opacity-10"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-black text-rose-50 mb-6 tracking-wider drop-shadow-lg">
            LILY <span className="text-amber-300">/ </span>
          </h1>
          <p className="text-xl md:text-2xl text-rose-50 mb-8 font-light tracking-wide drop-shadow">
            Experience Premium Beauty & Cosmetics
          </p>
          <p className="text-lg text-rose-100 mb-12 max-w-2xl mx-auto drop-shadow">
            Discover our carefully curated selection of skincare and beauty products, 
            designed to enhance your natural beauty with premium ingredients.
          </p>
          <Link href="/shop">
            <a>
              <Button className="bg-amber-300 hover:bg-amber-400 text-rose-950 font-bold text-lg px-8 py-6 rounded-lg flex items-center gap-2 mx-auto transition transform hover:scale-105">
                Shop Now
                <ChevronRight size={24} />
              </Button>
            </a>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-rose-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black text-rose-950 text-center mb-16">
            Why Choose LILY
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition border-l-4 border-rose-700">
              <h3 className="text-2xl font-bold text-rose-950 mb-4">Natural Ingredients</h3>
              <p className="text-rose-700">
                We use only the finest natural ingredients, ethically sourced and 
                scientifically proven to nourish your skin.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition border-l-4 border-amber-300">
              <h3 className="text-2xl font-bold text-rose-950 mb-4">Cruelty Free</h3>
              <p className="text-rose-700">
                All our products are 100% cruelty-free and never tested on animals, 
                reflecting our commitment to ethical beauty.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition border-l-4 border-rose-500">
              <h3 className="text-2xl font-bold text-rose-950 mb-4">Dermatologist Tested</h3>
              <p className="text-rose-700">
                Every formula undergoes rigorous testing to ensure safety and 
                effectiveness for all skin types.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-700 to-rose-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-rose-50 mb-6">
            Ready to Elevate Your Beauty?
          </h2>
          <p className="text-xl text-rose-100 mb-8 max-w-2xl mx-auto">
            Explore our full collection of premium skincare and cosmetics
          </p>
          <Link href="/shop">
            <a>
              <Button className="bg-amber-300 hover:bg-amber-400 text-rose-950 font-bold text-lg px-8 py-6 rounded-lg transition transform hover:scale-105">
                Browse Collection
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
