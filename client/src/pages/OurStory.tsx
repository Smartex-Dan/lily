import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export default function OurStory() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-orange-700 to-amber-800">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-cream mb-6">Our Story</h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            From a passion for coffee to a global community of enthusiasts
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-8 text-lg text-orange-700 leading-relaxed">
            <p>
              Aura Coffee began with a simple idea: to bring the world's finest coffees to coffee 
              lovers everywhere, while building meaningful relationships with the farmers who grow them.
            </p>

            <p>
              Our founder, inspired by a journey through the coffee-growing regions of Ethiopia, 
              Colombia, and Kenya, realized that most coffee drinkers never knew the story behind 
              their cup. They didn't know about the hands that planted and harvested the beans, 
              the altitude of the mountains, or the unique characteristics that made each origin special.
            </p>

            <p>
              This realization sparked a mission: to create a coffee brand that celebrated the craft, 
              honored the farmers, and educated the community. Aura Coffee was born from this vision.
            </p>

            <h2 className="text-3xl font-black text-orange-900 mt-12">Our Journey</h2>

            <p>
              Starting with a small roastery and a handful of direct relationships with farmers, 
              we began roasting small batches of exceptional coffee. Every bean was carefully selected, 
              every roast meticulously monitored, and every cup crafted with intention.
            </p>

            <p>
              As word spread about our commitment to quality and sustainability, our community grew. 
              Coffee enthusiasts from around the world discovered Aura, not just for the exceptional 
              taste, but for the story and values behind each bag.
            </p>

            <p>
              Today, Aura Coffee has expanded our collection to include single-origins from the world's 
              most renowned coffee regions, carefully curated blends that showcase flavor complexity, 
              and premium accessories for the true coffee aficionado. But our core mission remains unchanged: 
              to deliver exceptional coffee while supporting sustainable farming practices and fair trade.
            </p>

            <h2 className="text-3xl font-black text-orange-900 mt-12">Why Aura?</h2>

            <p>
              The name "Aura" represents the essence of what we believe coffee should be. An aura is 
              an invisible energy that surrounds something, giving it character and presence. We believe 
              that great coffee has an aura—a distinctive quality that sets it apart, a presence that 
              elevates the moment, and an energy that brings people together.
            </p>

            <p>
              Every cup of Aura Coffee carries this aura. It's the result of passion, precision, and 
              purpose. It's a connection to the farmer who grew it, the roaster who perfected it, and 
              the community that celebrates it.
            </p>

            <h2 className="text-3xl font-black text-orange-900 mt-12">Looking Forward</h2>

            <p>
              As we continue to grow, we remain committed to our founding principles. We're expanding 
              our farmer partnerships, investing in sustainable practices, and deepening our connection 
              with the coffee community. We're not just selling coffee—we're building a movement of 
              coffee lovers who appreciate quality, value sustainability, and believe that every cup 
              tells a story.
            </p>

            <p>
              Thank you for being part of the Aura Coffee journey. Every purchase supports our mission 
              to make the world's finest coffee accessible while honoring the people and places that 
              make it possible.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-black text-orange-700 mb-2">50+</p>
              <p className="text-lg text-orange-600">Direct Farmer Partnerships</p>
            </div>
            <div>
              <p className="text-4xl font-black text-orange-700 mb-2">15</p>
              <p className="text-lg text-orange-600">Coffee Origins</p>
            </div>
            <div>
              <p className="text-4xl font-black text-orange-700 mb-2">100K+</p>
              <p className="text-lg text-orange-600">Happy Coffee Lovers</p>
            </div>
            <div>
              <p className="text-4xl font-black text-orange-700 mb-2">100%</p>
              <p className="text-lg text-orange-600">Ethically Sourced</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-700 to-amber-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-cream mb-6">Ready to Experience the Aura Difference?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Discover our collection of premium coffees and join our community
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
