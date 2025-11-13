import { Button } from "@/components/ui/button";
import { CheckCircle, Target, Lightbulb, Users } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="text-sm font-medium text-primary">About Us</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              We Create Digital Ideas That Are{" "}
              <span className="text-primary">
                Bigger, Bolder, Built to Make an Impact
              </span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Since 2022, Samvada Communications has been on a mission to redefine digital marketing 
              with purpose, passion, and performance. Every strategy is rooted in purpose, driven by 
              creativity, and designed to deliver measurable results. We think beyond trends, beyond 
              platforms — because your brand deserves more than ordinary.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Strategy-Driven Approach</h4>
                  <p className="text-muted-foreground">Data-backed decisions that drive real results</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Creative Excellence</h4>
                  <p className="text-muted-foreground">Designs and content that stand out and engage</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Measurable Impact</h4>
                  <p className="text-muted-foreground">Solutions built to deliver tangible business growth</p>
                </div>
              </div>
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary-dark text-primary-foreground shadow-medium transition-smooth">
              Learn More About Us
            </Button>
          </div>

          {/* Right content - Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-medium transition-smooth">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Purpose-Driven</h3>
              <p className="text-muted-foreground">
                Every project starts with understanding your goals and crafting strategies that align with your vision.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-medium transition-smooth sm:mt-8">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Innovation First</h3>
              <p className="text-muted-foreground">
                We push boundaries and explore new ideas to keep your brand ahead of the curve.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-medium transition-smooth">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Client Partnership</h3>
              <p className="text-muted-foreground">
                Your success is our success. We work alongside you as dedicated partners.
              </p>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-medium transition-smooth sm:mt-8">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Quality Guaranteed</h3>
              <p className="text-muted-foreground">
                Exceptional results delivered on time, every time, with attention to detail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
