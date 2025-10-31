import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle, Users, Rocket, Award } from "lucide-react";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <Navigation user={user} />
      <Hero />

      {/* Why Choose Us Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-4">Why Choose MadeByUs?</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          We combine creativity, technical expertise, and client-focused approach to deliver exceptional digital solutions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <CheckCircle className="w-12 h-12 mx-auto text-primary mb-4" />
              <CardTitle>Quality First</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                We deliver pixel-perfect, high-performance solutions that exceed expectations
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="w-12 h-12 mx-auto text-primary mb-4" />
              <CardTitle>Client-Focused</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Your success is our priority. We work closely with you at every step
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Rocket className="w-12 h-12 mx-auto text-primary mb-4" />
              <CardTitle>Fast Delivery</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Agile development process ensures quick turnaround without compromising quality
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Award className="w-12 h-12 mx-auto text-primary mb-4" />
              <CardTitle>Proven Results</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Track record of successful projects and satisfied clients across industries
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-hero py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Project?</h2>
          <p className="text-white/90 mb-8 text-lg max-w-2xl mx-auto">
            Let's turn your vision into reality. Contact us today for a free consultation
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
