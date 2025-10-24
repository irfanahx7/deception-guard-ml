import { useState } from "react";
import { Shield, Zap, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cyber.jpg";
import HowItWorksModal from "./HowItWorksModal";

const Hero = () => {
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  
  const scrollToDetector = () => {
    document.getElementById('detector')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with hero image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background z-10" />
        <img 
          src={heroImage} 
          alt="Cybersecurity Shield"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Threat Intelligence</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              AI in Phishing Detection and Prevention
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Empowering cybersecurity with the intelligence to see beyond deception. 
            Advanced AI analyzes phishing attempts in real-time.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              onClick={scrollToDetector}
              className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-xl cyber-glow transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Detection
                <Zap className="w-5 h-5 group-hover:animate-pulse" />
              </span>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setShowHowItWorks(true)}
              className="border-2 border-primary/30 hover:border-primary hover:bg-primary/10 px-8 py-6 text-lg rounded-xl transition-all duration-300"
            >
              <Eye className="w-5 h-5 mr-2" />
              See How It Works
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">99.8%</div>
              <div className="text-sm text-muted-foreground">Detection Rate</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">&lt;100ms</div>
              <div className="text-sm text-muted-foreground">Analysis Time</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">Multi-Modal</div>
              <div className="text-sm text-muted-foreground">AI Ensemble</div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
      
      <HowItWorksModal open={showHowItWorks} onOpenChange={setShowHowItWorks} />
    </section>
  );
};

export default Hero;
