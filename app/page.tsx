import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          🐕 Welcome to Pepe
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          The modern dog sitting platform that connects loving pet owners with trusted sitters
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
          <Input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full"
          />
          <Button size="lg" className="w-full sm:w-auto">
            Get Started
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Why Choose Pepe?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>🛡️ Trusted Sitters</CardTitle>
              <CardDescription>
                All sitters are verified and background-checked
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Every sitter goes through our rigorous vetting process to ensure your furry friend is in safe hands.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>📱 Real-Time Updates</CardTitle>
              <CardDescription>
                Stay connected with photo updates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Receive photos and updates throughout the day so you always know your pup is happy and safe.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>💳 Easy Booking</CardTitle>
              <CardDescription>
                Book and pay in seconds
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Simple scheduling, secure payments, and instant confirmation. Dog sitting made effortless.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-4">1️⃣</div>
              <h3 className="text-xl font-semibold mb-2">Create Your Profile</h3>
              <p className="text-muted-foreground">
                Tell us about your dog and what they need
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">2️⃣</div>
              <h3 className="text-xl font-semibold mb-2">Find a Sitter</h3>
              <p className="text-muted-foreground">
                Browse verified sitters in your area
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">3️⃣</div>
              <h3 className="text-xl font-semibold mb-2">Book & Relax</h3>
              <p className="text-muted-foreground">
                Schedule your sitting and enjoy peace of mind
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Find Your Perfect Sitter?
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of happy dog owners who trust Pepe with their beloved pets
        </p>
        <Button size="lg" className="text-lg px-8">
          Sign Up Now
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2026 Pepe. All rights reserved. 🐕</p>
        </div>
      </footer>
    </div>
  );
}
