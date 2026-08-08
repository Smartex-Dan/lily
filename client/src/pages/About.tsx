import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-rose-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-rose-700 to-rose-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-rose-50 mb-6">About LILY</h1>
          <p className="text-xl text-rose-100 max-w-2xl mx-auto">
            Crafting exceptional beauty experiences through passion, quality, and natural ingredients
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black text-rose-950 mb-6">Our Mission</h2>
              <p className="text-lg text-rose-700 mb-4">
                At LILY, we believe that true beauty starts with the finest ingredients. 
                We work with ethical suppliers around the world to source premium natural components 
                while ensuring sustainable and eco-friendly practices.
              </p>
              <p className="text-lg text-rose-700">
                Every LILY product tells a story—of meticulous formulation, ethical sourcing, 
                and beauty enthusiasts who appreciate the craft. We're committed to transparency, 
                quality, and making a positive impact on the beauty industry.
              </p>
            </div>
            <div
              className="h-96 rounded-lg bg-rose-100 overflow-hidden"
              style={{
                backgroundImage: 'url(/pexels-harper-sunday-17545641.jpg)',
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
          <h2 className="text-4xl font-black text-rose-950 text-center mb-16">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="p-8 bg-rose-50 rounded-lg border-l-4 border-rose-700">
              <h3 className="text-2xl font-bold text-rose-950 mb-4">Quality First</h3>
              <p className="text-rose-700">
                We never compromise on quality. Every formula is carefully selected, 
                lab-tested, and refined to meet our exacting standards.
              </p>
            </div>

            {/* Value 2 */}
            <div className="p-8 bg-rose-50 rounded-lg border-l-4 border-amber-300">
              <h3 className="text-2xl font-bold text-rose-950 mb-4">Sustainability</h3>
              <p className="text-rose-700">
                We're committed to environmental responsibility and support farmers in 
                implementing sustainable practices that protect our planet.
              </p>
            </div>

            {/* Value 3 */}
            <div className="p-8 bg-rose-50 rounded-lg border-l-4 border-rose-500">
              <h3 className="text-2xl font-bold text-rose-950 mb-4">Community</h3>
              <p className="text-rose-700">
                We believe in building strong relationships with suppliers, partners, and 
                beauty enthusiasts around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing Philosophy */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-rose-950 mb-12">Our Sourcing Philosophy</h2>
          <div className="space-y-8">
            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-rose-700 text-rose-50 rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold text-rose-950 mb-2">Direct Relationships</h3>
                <p className="text-lg text-rose-700">
                  We work directly with ingredient suppliers, eliminating unnecessary middlemen and 
                  ensuring fair prices for quality materials.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-rose-700 text-rose-50 rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold text-rose-950 mb-2">Traceability</h3>
                <p className="text-lg text-rose-700">
                  Every batch can be traced back to its origin. We know exactly where each 
                  ingredient comes from and how it was produced.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-rose-700 text-rose-50 rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold text-rose-950 mb-2">Quality Control</h3>
                <p className="text-lg text-rose-700">
                  Our expert formulation team evaluates every batch to ensure only the finest 
                  products make it into our collection.
                </p>
              </div>
            </div>

            <div className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-rose-700 text-rose-50 rounded-full flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-2xl font-bold text-rose-950 mb-2">Small Batch Formulation</h3>
                <p className="text-lg text-rose-700">
                  We formulate in small batches to maintain consistency and freshness, bringing 
                  out the unique qualities of each ingredient.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-700 to-rose-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-rose-50 mb-6">Join the LILY Community</h2>
          <p className="text-xl text-rose-100 mb-8 max-w-2xl mx-auto">
            Experience the difference that quality, care, and passion make in every product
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
    </div>
  );
}
