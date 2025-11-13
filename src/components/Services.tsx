import { Code, Palette, Film, TrendingUp, Megaphone, PenTool } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Fast, secure, and responsive websites that match your brand's personality. From concept to launch, we build digital experiences that drive results.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Visual identity that speaks volumes. From logos to complete brand systems, we create designs that capture attention and communicate your message.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Film,
    title: "Video Editing",
    description: "Compelling video content that tells your story. Professional editing and post-production that engages your audience and elevates your brand.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Strategic campaigns that boost engagement and drive growth. From SEO to social media, we help you build a powerful online presence.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Megaphone,
    title: "Social Media Management",
    description: "Engaging content and strategic planning across all platforms. We help you connect with your audience and build lasting relationships.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: PenTool,
    title: "Brand Strategy",
    description: "Comprehensive brand development from positioning to messaging. We help you define and communicate what makes your brand unique.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-20 sm:py-28 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-primary">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive digital solutions tailored to elevate your brand and achieve your business goals
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-medium transition-smooth border-border/50 hover:border-primary/20 overflow-hidden"
              >
                <CardContent className="p-6 sm:p-8">
                  {/* Icon */}
                  <div className={`w-14 h-14 ${service.bgColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-bounce`}>
                    <Icon className={`w-7 h-7 ${service.color}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-smooth">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  {/* Hover effect line */}
                  <div className="h-1 w-0 gradient-primary rounded-full mt-6 group-hover:w-full transition-smooth" />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};
