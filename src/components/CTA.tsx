import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-primary" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Let's collaborate to create something extraordinary. Your next big project starts with a conversation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-accent hover:text-accent-foreground shadow-glow group transition-smooth"
            >
              <Mail className="mr-2 w-5 h-5" />
              Get in Touch
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary transition-smooth"
            >
              View Case Studies
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">Fast Delivery</div>
              <div className="text-white/80">On-time project completion</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">24/7 Support</div>
              <div className="text-white/80">Always here to help</div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">Best Quality</div>
              <div className="text-white/80">Excellence guaranteed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
