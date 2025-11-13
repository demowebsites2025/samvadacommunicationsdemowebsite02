import { Code, Palette, Video, TrendingUp, Globe, Smartphone, Search, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const Services = () => {
  return (
    <div className="pt-32 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive digital solutions tailored to elevate your brand and drive business growth
          </p>
        </div>

        {/* Main Services */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Web Development */}
          <div className="bg-card rounded-lg border overflow-hidden animate-slide-in-left">
            <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop" 
                alt="Web Development" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <Code className="absolute bottom-4 left-4 w-8 h-8 text-white" />
            </div>
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-4">Web Development</h2>
              <p className="text-muted-foreground mb-6">
                Create stunning, responsive websites that engage your audience and drive conversions.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary" />
                  <span className="text-sm">Custom Website Design</span>
                </li>
                <li className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-primary" />
                  <span className="text-sm">Mobile-First Development</span>
                </li>
                <li className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-primary" />
                  <span className="text-sm">E-commerce Solutions</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Graphic Design */}
          <div className="bg-card rounded-lg border overflow-hidden animate-slide-in-right delay-200">
            <div className="h-48 bg-gradient-to-br from-pink-500 to-orange-500 relative">
              <img 
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop" 
                alt="Graphic Design" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <Palette className="absolute bottom-4 left-4 w-8 h-8 text-white" />
            </div>
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-4">Graphic Design</h2>
              <p className="text-muted-foreground mb-6">
                Visual storytelling that captures your brand essence and communicates your message effectively.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-primary" />
                  <span className="text-sm">Brand Identity Design</span>
                </li>
                <li className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-primary" />
                  <span className="text-sm">Marketing Materials</span>
                </li>
                <li className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-primary" />
                  <span className="text-sm">Social Media Graphics</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Video Editing */}
          <div className="bg-card rounded-lg border overflow-hidden animate-slide-in-left delay-300">
            <div className="h-48 bg-gradient-to-br from-red-500 to-purple-600 relative">
              <img 
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=500&h=300&fit=crop" 
                alt="Video Editing" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <Video className="absolute bottom-4 left-4 w-8 h-8 text-white" />
            </div>
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-4">Video Editing</h2>
              <p className="text-muted-foreground mb-6">
                Professional video production and editing services that bring your stories to life.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-primary" />
                  <span className="text-sm">Promotional Videos</span>
                </li>
                <li className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-primary" />
                  <span className="text-sm">Social Media Content</span>
                </li>
                <li className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-primary" />
                  <span className="text-sm">Corporate Videos</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Digital Marketing */}
          <div className="bg-card rounded-lg border overflow-hidden animate-slide-in-right delay-500">
            <div className="h-48 bg-gradient-to-br from-green-500 to-blue-600 relative">
              <img 
                src="https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=500&h=300&fit=crop" 
                alt="Digital Marketing" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <TrendingUp className="absolute bottom-4 left-4 w-8 h-8 text-white" />
            </div>
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-4">Digital Marketing</h2>
              <p className="text-muted-foreground mb-6">
                Strategic marketing campaigns that increase visibility, engagement, and conversions.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-primary" />
                  <span className="text-sm">SEO Optimization</span>
                </li>
                <li className="flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-primary" />
                  <span className="text-sm">Social Media Management</span>
                </li>
                <li className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-sm">Content Marketing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="bg-secondary/30 p-8 rounded-lg mb-16 animate-fade-in-up">
          <h2 className="text-3xl font-bold text-center mb-12">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="font-semibold mb-2">Discovery</h3>
              <p className="text-sm text-muted-foreground">Understanding your goals and requirements</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="font-semibold mb-2">Strategy</h3>
              <p className="text-sm text-muted-foreground">Developing a tailored approach</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="font-semibold mb-2">Execution</h3>
              <p className="text-sm text-muted-foreground">Bringing your vision to life</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">4</div>
              <h3 className="font-semibold mb-2">Delivery</h3>
              <p className="text-sm text-muted-foreground">Launching and optimizing results</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center animate-scale-in">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how we can help grow your business
          </p>
          <Link to="/contact">
            <Button size="lg">
              Start Your Project
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};