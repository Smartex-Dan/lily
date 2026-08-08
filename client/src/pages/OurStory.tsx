import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export default function OurStory() {
  return (
    <div className="min-h-screen bg-rose-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-rose-700 to-rose-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-rose-50 mb-6">Our Story</h1>
          <p className="text-xl text-rose-100 max-w-2xl mx-auto">
            From a passion for natural beauty to a global community of enthusiasts
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div
            className="h-72 rounded-lg overflow-hidden mb-12"
            style={{
              backgroundImage: 'url(/pexels-karola-g-4735885.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>
          <div className="space-y-8 text-lg text-rose-700 leading-relaxed">
            <p>
              LILY began with a simple idea: to bring the world's finest natural beauty products to 
              everyone, while building meaningful relationships with the ethical suppliers who provide them.
            </p>

            <p>
              Our founder, inspired by the diverse beauty rituals found across the globe, 
              realized that most consumers never knew the story behind their skincare. They didn't 
              know about the natural ingredients, the ethical harvesting methods, or the unique 
              formulations that made each product special.
            </p>

            <p>
              This realization sparked a mission: to create a beauty brand that celebrated the craft, 
              honored nature, and educated the community. LILY was born from this vision.
            </p>

            <h2 className="text-3xl font-black text-rose-950 mt-12">Our Journey</h2>

            <p>
              Starting with a small lab and a handful of direct relationships with organic farmers, 
              we began formulating small batches of exceptional skincare. Every ingredient was carefully 
              selected, every formula meticulously tested, and every product crafted with intention.
            </p>

            <p>
              As word spread about our commitment to quality and ethical beauty, our community grew. 
              Beauty enthusiasts from around the world discovered LILY, not just for the exceptional 
              results, but for the story and values behind each bottle.
            </p>

            <p>
              Today, LILY has expanded our collection to include premium skincare, cosmetics, and 
              beauty accessories. But our core mission remains unchanged: to deliver exceptional 
              beauty products while supporting sustainable practices and cruelty-free beauty.
            </p>

            <h2 className="text-3xl font-black text-rose-950 mt-12">Why LILY?</h2>

            <div
              className="h-64 rounded-lg overflow-hidden"
              style={{
                backgroundImage: 'url(/pexels-alexandra-katl-344439658-35756968.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>

            <p>
              The name "LILY" represents purity, beauty, and rebirth. Just like the flower, 
              we believe that beauty should be natural, resilient, and elegant. We believe 
              that great beauty products should nourish not just the skin, but the spirit.
            </p>

            <p>
              Every LILY product carries this essence. It's the result of passion, precision, and 
              purpose. It's a connection to the nature that provided the ingredients, the chemist 
              who perfected the formula, and the community that celebrates it.
            </p>

            <h2 className="text-3xl font-black text-rose-950 mt-12">Looking Forward</h2>

            <p>
              As we continue to grow, we remain committed to our founding principles. We're expanding 
              our ethical partnerships, investing in sustainable packaging, and deepening our connection 
              with the beauty community. We're not just selling cosmetics—we're building a movement of 
              beauty lovers who appreciate quality, value sustainability, and believe that every product 
              tells a story.
            </p>

            <p>
              Thank you for being part of the LILY journey. Every purchase supports our mission 
              to make the world's finest beauty products accessible while honoring the people and 
              places that make it possible.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-black text-rose-700 mb-2">30+</p>
              <p className="text-lg text-rose-600">Ethical Supplier Partnerships</p>
            </div>
            <div>
              <p className="text-4xl font-black text-rose-700 mb-2">100+</p>
              <p className="text-lg text-rose-600">Natural Ingredients</p>
            </div>
            <div>
              <p className="text-4xl font-black text-rose-700 mb-2">50K+</p>
              <p className="text-lg text-rose-600">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-black text-rose-700 mb-2">100%</p>
              <p className="text-lg text-rose-600">Cruelty Free</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-rose-700 to-rose-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-rose-50 mb-6">Ready to Experience the LILY Difference?</h2>
          <p className="text-xl text-rose-100 mb-8 max-w-2xl mx-auto">
            Discover our collection of premium beauty products and join our community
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
