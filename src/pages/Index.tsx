import { Link } from 'react-router-dom';
import { UtensilsCrossed, ShoppingBag, Clock, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroFood from '@/assets/hero-food.jpg';

/**
 * Landing page for Smart Canteen System.
 * Welcomes users and provides navigation to menu and admin.
 */
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[600px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={heroFood} 
            alt="Delicious Indian food spread" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        {/* Decorative blurs */}
        <div className="absolute top-20 right-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 left-10 h-48 w-48 rounded-full bg-canteen-yellow/20 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4 py-20 sm:py-32">
          <div className="mx-auto max-w-4xl text-center">
            {/* Logo Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 animate-fade-in">
              <UtensilsCrossed className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-primary">Smart Digital Canteen</span>
            </div>

            {/* Main Heading */}
            <h1 className="mb-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl animate-fade-in-up">
              Delicious Food,{' '}
              <span className="gradient-text">Delivered Fast</span>
            </h1>

            {/* Subtitle */}
            <p className="mb-10 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto animate-fade-in-up delay-100">
              Browse our daily menu, add your favorites to cart, and pick up your order fresh from the canteen. 
              No waiting in long queues!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-200">
              <Link to="/menu">
                <Button variant="hero" size="xl">
                  <ShoppingBag className="h-5 w-5" />
                  View Menu
                </Button>
              </Link>
              <Link to="/admin/login">
                <Button variant="hero-outline" size="xl">
                  Admin Login
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-display text-3xl font-bold text-foreground mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Feature 1 */}
            <div className="text-center p-6 rounded-2xl bg-card shadow-card hover:shadow-large transition-all duration-300 animate-fade-in-up delay-100">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
                <UtensilsCrossed className="h-8 w-8" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">Browse Menu</h3>
              <p className="text-muted-foreground">
                Explore our daily menu with fresh items across multiple categories
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6 rounded-2xl bg-card shadow-card hover:shadow-large transition-all duration-300 animate-fade-in-up delay-200">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-canteen-green/10 text-canteen-green mb-4">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">Add to Cart</h3>
              <p className="text-muted-foreground">
                Select your favorite dishes and add them to your cart with one click
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6 rounded-2xl bg-card shadow-card hover:shadow-large transition-all duration-300 animate-fade-in-up delay-300">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-canteen-yellow/20 text-canteen-brown mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">Pick Up & Pay</h3>
              <p className="text-muted-foreground">
                Collect your order at the counter and pay conveniently in cash
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-canteen-yellow text-canteen-yellow" />
            ))}
          </div>
          <blockquote className="max-w-2xl mx-auto">
            <p className="text-xl text-foreground italic mb-4">
              "No more waiting in long queues! I just browse the menu, place my order, and pick it up when it's ready. 
              Smart Canteen has made my lunch breaks so much better."
            </p>
            <footer className="text-muted-foreground">
              — Happy Student
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            <UtensilsCrossed className="h-4 w-4" />
            Smart Canteen © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
