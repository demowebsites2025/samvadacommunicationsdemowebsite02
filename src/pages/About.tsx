import { Users, Target, Award, Clock } from "lucide-react";

export const About = () => {
  return (
    <div className="pt-32 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in-up">
          <h1 className="text-4xl font-bold mb-6">About Samvada Communications</h1>
          <p className="text-xl text-muted-foreground">
            We are a passionate team of digital experts dedicated to helping businesses 
            thrive in the digital landscape through innovative solutions and creative excellence.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 animate-scale-in delay-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">2+</div>
            <div className="text-muted-foreground">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">30+</div>
            <div className="text-muted-foreground">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Support</div>
          </div>
        </div>

        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 animate-fade-in-up delay-300">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4">
              Founded in 2022 in Saligrama, Udupi, Samvada Communications began with a simple 
              mission: to bridge the gap between businesses and their digital potential.
            </p>
            <p className="text-muted-foreground mb-4">
              What started as a small team with big dreams has grown into a comprehensive 
              digital agency that serves clients across various industries, helping them 
              establish strong online presence and achieve measurable results.
            </p>
            <p className="text-muted-foreground">
              Today, we continue to evolve with the latest technologies and trends, 
              ensuring our clients stay ahead in the competitive digital landscape.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Values</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Target className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Results-Driven</h3>
                  <p className="text-muted-foreground text-sm">Every project is focused on delivering measurable outcomes</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Client-Centric</h3>
                  <p className="text-muted-foreground text-sm">Your success is our priority, always</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Quality Excellence</h3>
                  <p className="text-muted-foreground text-sm">We maintain the highest standards in everything we do</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Timely Delivery</h3>
                  <p className="text-muted-foreground text-sm">We respect deadlines and deliver on time, every time</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-in-left delay-500">
          <div className="bg-card p-8 rounded-lg border">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              To empower businesses with innovative digital solutions that drive growth, 
              enhance brand visibility, and create meaningful connections with their audience.
            </p>
          </div>
          <div className="bg-card p-8 rounded-lg border">
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-muted-foreground">
              To be the leading digital communications agency in Karnataka, known for 
              creativity, reliability, and transformative results that help businesses thrive.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};