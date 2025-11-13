import { Hero } from "@/components/Hero";
import { ModernHero } from "@/components/ModernHero";
import { TestimonialSection } from "@/components/TestimonialSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Code, Palette, Video, TrendingUp } from "lucide-react";

export const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* Brief About Section */}
      <section className="py-16 bg-secondary/30 animate-fade-in-up">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">About Samvada Communications</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Since 2022, we've been creating digital experiences that drive results. 
              Our team combines strategy, creativity, and technology to help businesses 
              grow their online presence and achieve their goals.
            </p>
            <Link to="/about">
              <Button variant="outline" className="group">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Brief Services Section */}
      <section className="py-16 animate-fade-in-up delay-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground">
              We offer comprehensive digital solutions to elevate your brand
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-6 bg-card rounded-lg border">
              <Code className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Web Development</h3>
              <p className="text-muted-foreground text-sm">Modern, responsive websites</p>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border">
              <Palette className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Graphic Design</h3>
              <p className="text-muted-foreground text-sm">Creative visual solutions</p>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border">
              <Video className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Video Editing</h3>
              <p className="text-muted-foreground text-sm">Professional video content</p>
            </div>
            <div className="text-center p-6 bg-card rounded-lg border">
              <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Digital Marketing</h3>
              <p className="text-muted-foreground text-sm">Growth-focused strategies</p>
            </div>
          </div>
          
          <div className="text-center">
            <Link to="/services">
              <Button className="group">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <ModernHero />
      <TestimonialSection />

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground animate-scale-in delay-500">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's create something amazing together
          </p>
          <Link to="/contact">
            <Button variant="secondary" size="lg">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};