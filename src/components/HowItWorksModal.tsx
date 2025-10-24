import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Brain, Link as LinkIcon, Layers, Shield, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

interface HowItWorksModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const HowItWorksModal = ({ open, onOpenChange }: HowItWorksModalProps) => {
  const steps = [
    {
      icon: LinkIcon,
      title: "1. Input Analysis",
      description: "Submit URLs, emails, text messages, or scripts for analysis. Our system accepts multiple input types for comprehensive threat detection."
    },
    {
      icon: Brain,
      title: "2. AI Processing",
      description: "Multi-modal AI ensemble analyzes your input using NLP (TF-IDF), URL pattern detection (XGBoost), and behavioral analysis."
    },
    {
      icon: Layers,
      title: "3. Threat Assessment",
      description: "Models combine their predictions with adaptive weighting to generate a risk score and confidence level."
    },
    {
      icon: Shield,
      title: "4. Results & Recommendations",
      description: "Receive detailed threat analysis with actionable security procedures and transparent AI reasoning."
    }
  ];

  const features = [
    "Real-time threat detection in under 2.5 seconds",
    "99.8% detection accuracy across multiple threat types",
    "Transparent AI explainability for every prediction",
    "Multi-language support for global protection",
    "Continuous learning from new threat patterns"
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            How Our AI Detection Works
          </DialogTitle>
          <DialogDescription>
            Understanding the multi-modal AI system that protects you from phishing threats
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Process Steps */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Detection Process</h3>
            <div className="grid gap-4">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <Card key={idx} className="p-4 border-border/50 bg-card/50">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold">{step.title}</h4>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Key Capabilities</h3>
            <div className="grid gap-2">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Details */}
          <Card className="p-4 bg-muted/30 border-border/50">
            <h4 className="font-semibold mb-2">Technical Approach</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our system employs an ensemble of specialized AI models: <strong>Text Intelligence</strong> uses 
              TF-IDF vectorization with Logistic Regression for natural language processing, <strong>URL Intelligence</strong> leverages 
              XGBoost for domain pattern analysis and reputation scoring, and <strong>Script Analysis</strong> performs 
              static code analysis with behavioral sandbox simulation. The ensemble fusion layer combines predictions 
              using adaptive weighting based on input type and historical accuracy.
            </p>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HowItWorksModal;