import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

const Services = () => {
  const { user } = useAuth();

  const { data: services, isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .order("created_at", { ascending: true });
      
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen">
      <Navigation user={user} />
      
      <section className="pt-32 pb-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 animate-slide-up">Our Services</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto animate-fade-in">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : services && services.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  {service.icon && (
                    <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 text-3xl">
                      {service.icon}
                    </div>
                  )}
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {service.description}
                  </CardDescription>
                  {service.features && service.features.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature: string, index: number) => (
                        <Badge key={index} variant="secondary">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground mb-8">
              We offer a wide range of services including:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle>🌐 Web Development</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Custom websites and web applications built with modern technologies
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>📱 Mobile Apps</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Native and cross-platform mobile applications for Android and iOS
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>🎨 UI/UX Design</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Beautiful, intuitive designs that enhance user experience
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Services;
