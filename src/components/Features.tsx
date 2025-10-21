import { Brain, Link as LinkIcon, Layers, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: MessageSquare,
    title: "Text Intelligence",
    description: "NLP-powered analysis using TF-IDF and advanced language models to detect suspicious patterns in emails and messages.",
    gradient: "from-primary/20 to-transparent"
  },
  {
    icon: LinkIcon,
    title: "URL Intelligence",
    description: "Deep analysis of domain patterns, IP usage, TLD anomalies, and certificate validation using XGBoost algorithms.",
    gradient: "from-warning/20 to-transparent"
  },
  {
    icon: Layers,
    title: "Ensemble Fusion",
    description: "Multi-modal AI combining multiple detection models with adaptive weighting for superior accuracy.",
    gradient: "from-success/20 to-transparent"
  },
  {
    icon: Brain,
    title: "Explainability",
    description: "Human-readable justifications for every prediction, ensuring transparency and trust in AI decisions.",
    gradient: "from-destructive/20 to-transparent"
  }
];

const Features = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-primary">Multi-Modal</span> AI Defense
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our system combines multiple AI models to deliver comprehensive phishing protection
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="group relative overflow-hidden border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 hover:border-primary/50"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative p-6 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
