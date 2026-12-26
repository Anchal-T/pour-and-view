
import { useState, type FormEvent } from "react";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Leaf, Heart, Award, MapPin, Phone, Mail, Clock } from "lucide-react";

const Index = () => {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      // The endpoint answers 201 only once the message has been stored.
      if (response.status !== 201) throw new Error(`Unexpected status ${response.status}`);
      form.reset();
      toast({ title: "Message sent", description: "Thank you for getting in touch!" });
    } catch (error) {
      console.error("Failed to send contact message", error);
      toast({
        variant: "destructive",
        title: "Message could not be sent",
        description: "Please try again, or contact us by phone or email.",
      });
    } finally {
      setSending(false);
    }
  };

  const products = [
    {
      name: "Wildflower Honey Tea",
      description: "Organic herbal tea blend with local wildflower honey",
      price: "$8.99",
      category: "Tea",
      organic: true
    },
    {
      name: "Mountain Spring Water",
      description: "Pure spring water from the local mountain ranges",
      price: "$2.99",
      category: "Water",
      organic: true
    },
    {
      name: "Elderflower Lemonade",
      description: "Refreshing lemonade infused with elderflower essence",
      price: "$4.99",
      category: "Lemonade",
      organic: true
    },
    {
      name: "Chamomile Dreams",
      description: "Soothing chamomile tea perfect for evening relaxation",
      price: "$7.99",
      category: "Tea",
      organic: true
    },
    {
      name: "Fresh Mint Cooler",
      description: "Energizing mint-infused sparkling water",
      price: "$3.99",
      category: "Sparkling",
      organic: true
    },
    {
      name: "Lavender Latte",
      description: "Creamy oat milk latte with organic lavender",
      price: "$5.99",
      category: "Coffee",
      organic: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Background Image */}
      <section 
        className="relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('/lovable-uploads/f70e1a00-f1f3-4b85-b73e-c19e666ea5d0.png')`
        }}
      >
        <div className="text-center text-white max-w-4xl px-6">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 drop-shadow-lg">
            Meadow Springs
          </h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-md">
            Natural drinks crafted with love from our countryside meadows
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg">
              Shop Our Drinks
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-black px-8 py-6 text-lg">
              Learn Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8 text-green-800">From Nature's Heart to Yours</h2>
            <p className="text-lg text-green-700 mb-12 leading-relaxed">
              Nestled in the peaceful meadows where wildflowers dance in the breeze, Meadow Springs 
              has been crafting artisanal beverages since 2018. We believe that the best drinks come 
              from the purest ingredients, sourced directly from our local countryside.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-green-800">100% Organic</h3>
                <p className="text-green-600">All our ingredients are certified organic and locally sourced</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-green-800">Made with Love</h3>
                <p className="text-green-600">Every bottle is crafted with care and passion for quality</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-green-800">Award Winning</h3>
                <p className="text-green-600">Recognized for excellence in natural beverage production</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4 text-green-800">Our Natural Collection</h2>
          <p className="text-center text-green-600 mb-12 max-w-2xl mx-auto">
            Discover our carefully curated selection of artisanal beverages, each one telling a story of nature's bounty
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-green-100">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-green-800">{product.name}</CardTitle>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        {product.category}
                      </Badge>
                      {product.organic && (
                        <Badge className="bg-green-600 text-white">Organic</Badge>
                      )}
                    </div>
                  </div>
                  <CardDescription className="text-green-600">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-green-800">{product.price}</span>
                    <Button className="bg-green-600 hover:bg-green-700">Add to Cart</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-green-800 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12">Visit Our Meadow Store</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Come Experience Nature's Taste</h3>
                <p className="text-green-100 mb-6 leading-relaxed">
                  Visit our charming countryside store where you can taste our fresh beverages, 
                  learn about our brewing process, and take home a piece of meadow magic.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-green-400" />
                    <span>123 Meadow Lane, Countryside Valley, CV 12345</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-green-400" />
                    <span>(555) 123-MEADOW</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-green-400" />
                    <span>hello@meadowsprings.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-green-400" />
                    <span>Mon-Sat: 9AM-6PM, Sun: 11AM-4PM</span>
                  </div>
                </div>
              </div>
              <div className="bg-green-700 p-8 rounded-lg">
                <h3 className="text-2xl font-semibold mb-6">Get In Touch</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2 bg-green-600 border border-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                      placeholder="Your name"
                      name="name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-2 bg-green-600 border border-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                      placeholder="your@email.com"
                      name="email"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea 
                      className="w-full px-4 py-2 bg-green-600 border border-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 h-24"
                      placeholder="Tell us about your experience..."
                      name="message"
                      required
                    />
                  </div>
                  <Button type="submit" disabled={sending} className="w-full bg-green-500 hover:bg-green-400 text-white">
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-2xl font-bold">Meadow Springs</h3>
              <p className="text-green-300">Natural drinks from nature's heart</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-green-300">© 2024 Meadow Springs. All rights reserved.</p>
              <p className="text-green-400">Crafted with love in the countryside</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
