import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-orange-700 to-amber-800">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-cream mb-6">About Aura Coffee</h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            Crafting exceptional coffee experiences through passion, quality, and sustainability
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black text-orange-900 mb-6">Our Mission</h2>
              <p className="text-lg text-orange-700 mb-4">
                At Aura Coffee, we believe that great coffee starts with great relationships. 
                We work directly with coffee farmers around the world to source the finest beans 
                while ensuring fair compensation and sustainable farming practices.
              </p>
              <p className="text-lg text-orange-700">
                Every cup of Aura Coffee tells a story—of dedicated farmers, meticulous roasters, 
                and coffee lovers who appreciate the craft. We're committed to transparency, 
                quality, and making a positive impact on coffee-growing communities.
              </p>
            </div>
            <div
              className="h-96 rounded-lg bg-orange-100 overflow-hidden"
              style={{
                backgroundImage: 'url(/manus-storage/aura_coffee_brewing_e46c05ca.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-orange-900 text-center mb-16">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="p-8 bg-cream rounded-lg border-l-4 border-orange-700">
              <h3 className="text-2xl font-bold text-orange-900 mb-4">Quality First</h3>
              <p className="text-orange-700">
                We never compromise on quality. Every batch is carefully selected, roasted, 
                and tested to ensure it meets our exacting standards.
              </p>
            </div>

            {/* Value 2 */}
            <div className="p-8 bg-cream rounded-lg border-l-4 border-yellow-300">
              <h3 className="text-2xl font-bold text-orange-900 mb-4">Sustainability</h3>
              <p className="text-orange-700">
                We're committed to environmental responsibility and support farmers in 
                implementing sustainable practices that protect our planet.
              </p>
            </div>

            {/* Value 3 */}
            <div className="p-8 bg-cream rounded-lg border-l-4 border-orange-500">
              <h3 className="text-2xl font-bold text-orange-900 mb-4">Community</h3>
              <p className="text-orange-700">
                We believe in building strong relationships with farmers, partners, and 
                coffee enthusiasts around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing Philosophy */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-orange-900 mb-12">Our Sourcing Philosophy</h2>
          <div className="space-y-8">
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-700 text-cream rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold text-orange-900 mb-2">Direct Relationships</h3>
                <p className="text-lg text-orange-700">
                  We work directly with coffee farmers, eliminating unnecessary middlemen and 
                  ensuring fair prices for quality beans.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-700 text-cream rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold text-orange-900 mb-2">Traceability</h3>
                <p className="text-lg text-orange-700">
                  Every batch can be traced back to its origin. We know exactly where each 
                  coffee comes from and how it was grown.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-700 text-cream rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold text-orange-900 mb-2">Quality Control</h3>
                <p className="text-lg text-orange-700">
                  Our expert cupping team evaluates every lot to ensure only the finest beans 
                  make it into our collection.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-700 text-cream rounded-full flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-2xl font-bold text-orange-900 mb-2">Small Batch Roasting</h3>
                <p className="text-lg text-orange-700">
                  We roast in small batches to maintain consistency and freshness, bringing 
                  out the unique characteristics of each origin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-700 to-amber-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-cream mb-6">Join the Aura Community</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Experience the difference that quality, care, and passion make in every cup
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
    </div>
  );
}
