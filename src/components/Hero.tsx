import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Code, Smartphone, Zap } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              MadeByUs
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground mb-4 font-light">
            We Build Digital Dreams
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Transform your ideas into stunning web applications, mobile apps, and digital solutions that drive success
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" asChild className="text-lg">
              <Link to="/contact">
                Get Started <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg">
              <Link to="/portfolio">View Our Work</Link>
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-full border border-border">
              <Code className="text-primary" size={20} />
              <span>Web Development</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-full border border-border">
              <Smartphone className="text-primary" size={20} />
              <span>Mobile Apps</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-full border border-border">
              <Zap className="text-primary" size={20} />
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
