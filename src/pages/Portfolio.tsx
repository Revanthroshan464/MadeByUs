import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Portfolio = () => {
  const { user } = useAuth();

  const { data: portfolioItems, isLoading } = useQuery({
    queryKey: ["portfolio"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("portfolio_items")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen">
      <Navigation user={user} />
      
      <section className="pt-32 pb-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 animate-slide-up">Our Portfolio</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto animate-fade-in">
            Explore our latest projects and see how we've helped businesses succeed
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : portfolioItems && portfolioItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                {item.image_url && (
                  <div className="relative h-48 overflow-hidden bg-muted">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {item.category && (
                      <Badge className="absolute top-4 right-4">{item.category}</Badge>
                    )}
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.technologies.map((tech: string, index: number) => (
                        <Badge key={index} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {item.project_url && (
                    <Button variant="outline" size="sm" asChild className="w-full">
                      <a href={item.project_url} target="_blank" rel="noopener noreferrer">
                        View Project <ExternalLink size={16} className="ml-2" />
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">
              Our portfolio showcases a diverse range of successful projects. Check back soon to see our latest work!
            </p>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Portfolio;
