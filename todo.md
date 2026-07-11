# Aura Coffee E-Commerce Project TODO

## Database & Backend
- [ ] Create products table with fields: id, name, description, price, category, roastLevel, tastingNotes, grindOptions, imageUrl, createdAt, updatedAt
- [ ] Create cart items table with fields: id, userId, productId, quantity, createdAt, updatedAt
- [ ] Seed database with sample coffee products (blends, single origins, accessories)
- [ ] Create tRPC procedures for: listProducts, getProductById, addToCart, removeFromCart, getCart, clearCart

## Frontend - Navigation & Layout
- [ ] Build responsive top navigation bar with Aura Coffee logo, nav links (Shop, About, Our Story), and cart icon with badge
- [ ] Create cart drawer/sidebar component with item list, quantity controls, subtotal, and checkout button
- [ ] Build footer with newsletter signup, social links, and site navigation
- [ ] Set up 1970s retro-futurist theme with burnt orange to sepia brown gradient background
- [ ] Implement geometric shape overlays (semi-transparent circles and rounded rectangles)

## Frontend - Pages
- [ ] Build hero landing section with Aura Coffee branding, tagline, and CTA button
- [ ] Create product catalog page with grid layout, product cards, and filtering
- [ ] Build product detail page with roast level, tasting notes, grind options, and quantity selector
- [ ] Create About / Our Story section highlighting brand values and sourcing philosophy
- [ ] Build 404 Not Found page

## Styling & Design
- [ ] Configure Tailwind CSS with 1970s color palette (burnt orange, sepia, cream, yellow accents)
- [ ] Set up bold blocky sans-serif display font (cream color with drop shadows)
- [ ] Implement smooth gradient backgrounds and geometric shape decorations
- [ ] Ensure responsive design for mobile, tablet, and desktop viewports
- [ ] Add micro-interactions and smooth transitions throughout

## AI-Generated Assets
- [ ] Generate hero section image (cinematic coffee brewing scene with 1970s aesthetic)
- [ ] Generate product images for coffee bags (blends and single origins)
- [ ] Generate product images for accessories (grinders, brewers, etc.)
- [ ] Generate brand logo/wordmark for Aura Coffee
- [ ] Upload all generated assets to S3 via manus-upload-file

## Shopping & Checkout
- [ ] Implement add-to-cart functionality with real-time cart updates
- [ ] Build cart drawer with quantity adjustment and item removal
- [ ] Integrate Shopify for payment processing and order management
- [ ] Create checkout flow with shipping and payment information
- [ ] Implement order confirmation page

## Testing & Optimization
- [ ] Write vitest tests for cart operations (add, remove, update quantity)
- [ ] Write vitest tests for product queries
- [ ] Test responsive design across breakpoints
- [ ] Verify all navigation links work correctly
- [ ] Performance optimization and accessibility audit

## Deployment
- [ ] Create final checkpoint before publishing
- [ ] Publish to Manus hosting
