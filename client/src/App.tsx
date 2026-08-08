import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import OurStory from "./pages/OurStory";
import Navigation from "./components/Navigation";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import { useState } from "react";
import { trpc } from "./lib/trpc";
import { AIChatBox, Message } from "./components/AIChatBox";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

function Router() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Message[]>([
    { role: "system", content: "You are LILY's beauty assistant. You can help customers find products, explain finishes and ingredients, and offer skincare tips." },
  ]);

  const { data: cartItems = [] } = trpc.cart.getItems.useQuery();
  const addToCartMutation = trpc.cart.addItem.useMutation();
  const updateQuantityMutation = trpc.cart.updateQuantity.useMutation();
  const removeItemMutation = trpc.cart.removeItem.useMutation();
  const chatMutation = trpc.ai.chat.useMutation();
  const utils = trpc.useUtils();

  const handleAddToCart = async (productId: number) => {
    try {
      await addToCartMutation.mutateAsync({
        productId,
        quantity: 1,
      });
      await utils.cart.getItems.invalidate();
      setIsCartOpen(true);
    } catch (error) {
      console.error('Failed to add to cart', error);
    }
  };

  const handleUpdateQuantity = async (cartItemId: number, quantity: number) => {
    try {
      await updateQuantityMutation.mutateAsync({
        cartItemId,
        quantity,
      });
      await utils.cart.getItems.invalidate();
    } catch (error) {
      console.error('Failed to update quantity', error);
    }
  };

  const handleRemoveItem = async (cartItemId: number) => {
    try {
      await removeItemMutation.mutateAsync({
        cartItemId,
      });
      await utils.cart.getItems.invalidate();
    } catch (error) {
      console.error('Failed to remove item', error);
    }
  };

  const handleSendMessage = async (content: string) => {
    const newMessages: Message[] = [...chatMessages, { role: "user", content }];
    setChatMessages(newMessages);
    try {
      const response = await chatMutation.mutateAsync({ messages: newMessages });
      setChatMessages([...newMessages, { role: "assistant", content: response }]);
    } catch (error) {
      console.error('AI chat failed', error);
    }
  };

  return (
    <>
      <Navigation 
        cartCount={cartItems.length} 
        onCartClick={() => setIsCartOpen(true)} 
        onAIChatClick={() => setIsAIChatOpen(true)}
      />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/shop">{() => <Shop onAddToCart={handleAddToCart} />}</Route>
        <Route path="/product/:id" component={ProductDetail} />
        <Route path="/about" component={About} />
        <Route path="/story" component={OurStory} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          alert('Checkout coming soon!');
        }}
      />

      <Dialog open={isAIChatOpen} onOpenChange={setIsAIChatOpen}>
        <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none">
          <DialogTitle className="sr-only">AI Assistant</DialogTitle>
          <AIChatBox
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            isLoading={chatMutation.isPending}
            height="500px"
            suggestedPrompts={[
              "What's your best-selling product?",
              "Help me find a skincare routine",
              "What finish is best for oily skin?"
            ]}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
