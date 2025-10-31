import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Lightbulb } from "lucide-react";

const About = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <Navigation user={user} />
      
      <section className="pt-32 pb-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 animate-slide-up">About MadeByUs</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto animate-fade-in">
            We are a passionate team of developers and designers dedicated to creating exceptional digital experiences
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Who We Are</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            MadeByUs is a full-service digital agency specializing in web development, mobile app development, and comprehensive digital solutions. Founded with a vision to transform ideas into reality, we combine technical excellence with creative innovation to deliver products that not only meet but exceed our clients' expectations.
          </p>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Our team brings together years of experience in cutting-edge technologies, modern design principles, and agile development methodologies. We believe in building lasting relationships with our clients through transparent communication, reliable delivery, and exceptional results.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <Target className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="font-bold text-xl mb-3">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower businesses with innovative digital solutions that drive growth and success
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Heart className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="font-bold text-xl mb-3">Our Values</h3>
                <p className="text-muted-foreground">
                  Quality, integrity, and client satisfaction are at the core of everything we do
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <Lightbulb className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="font-bold text-xl mb-3">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the go-to partner for businesses seeking transformative digital solutions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
