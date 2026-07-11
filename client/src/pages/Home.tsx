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
            backgroundImage: 'url(/manus-storage/aura_hero_cinematic_c1881c7e.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Geometric Shapes */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full border-2 border-yellow-300 opacity-20"></div>
          <div className="absolute bottom-32 right-20 w-48 h-48 rounded-full border-2 border-orange-300 opacity-15"></div>
          <div className="absolute top-1/2 left-1/3 w-40 h-40 rounded-3xl border-2 border-cream opacity-10"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-black text-cream mb-6 tracking-wider drop-shadow-lg">
            AURA <span className="text-yellow-300">/ </span>COFFEE
          </h1>
          <p className="text-xl md:text-2xl text-cream mb-8 font-light tracking-wide drop-shadow">
            Experience Premium Coffee Roasted with Passion
          </p>
          <p className="text-lg text-orange-100 mb-12 max-w-2xl mx-auto drop-shadow">
            Discover our carefully curated selection of single-origin and blend coffees, 
            sourced from the world's finest coffee-growing regions.
          </p>
          <Link href="/shop">
            <a>
              <Button className="bg-yellow-300 hover:bg-yellow-400 text-orange-900 font-bold text-lg px-8 py-6 rounded-lg flex items-center gap-2 mx-auto transition transform hover:scale-105">
                Shop Now
                <ChevronRight size={24} />
              </Button>
            </a>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black text-orange-900 text-center mb-16">
            Why Choose Aura
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition border-l-4 border-orange-700">
              <h3 className="text-2xl font-bold text-orange-900 mb-4">Ethically Sourced</h3>
              <p className="text-orange-700">
                We partner directly with coffee farmers to ensure fair trade practices and 
                sustainable farming methods.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition border-l-4 border-yellow-300">
              <h3 className="text-2xl font-bold text-orange-900 mb-4">Small Batch Roasted</h3>
              <p className="text-orange-700">
                Each batch is carefully roasted in small quantities to ensure peak freshness 
                and flavor complexity.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition border-l-4 border-orange-500">
              <h3 className="text-2xl font-bold text-orange-900 mb-4">Exceptional Quality</h3>
              <p className="text-orange-700">
                We source only the highest-grade beans and employ rigorous quality control 
                throughout our process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-700 to-amber-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-cream mb-6">
            Ready to Elevate Your Coffee?
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Explore our full collection of premium coffees and accessories
          </p>
          <Link href="/shop">
            <a>
              <Button className="bg-yellow-300 hover:bg-yellow-400 text-orange-900 font-bold text-lg px-8 py-6 rounded-lg transition transform hover:scale-105">
                Browse Collection
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
