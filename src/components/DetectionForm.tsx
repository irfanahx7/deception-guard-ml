import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Shield, Link as LinkIcon, Mail, AlertCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DetectionResult {
  riskScore: number;
  confidence: number;
  verdict: "safe" | "suspicious" | "threat";
  reasoning: string;
  urlAnalysis?: {
    domainAge: string;
    tlsSecurity: string;
    reputation: string;
  };
  textAnalysis?: {
    suspiciousPatterns: string[];
    urgencyLevel: string;
  };
}

const DetectionForm = () => {
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const { toast } = useToast();

  const analyzeContent = async () => {
    if (!url && !text) {
      toast({
        title: "Input Required",
        description: "Please provide a URL or text to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI analysis (will be replaced with actual backend call)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock result for demonstration
    const mockResult: DetectionResult = {
      riskScore: Math.random() * 100,
      confidence: 85 + Math.random() * 15,
      verdict: Math.random() > 0.5 ? "safe" : "threat",
      reasoning: "Analysis based on ensemble AI models including text pattern recognition, URL reputation analysis, and behavioral heuristics.",
      urlAnalysis: url ? {
        domainAge: "< 30 days",
        tlsSecurity: "Invalid Certificate",
        reputation: "No established reputation"
      } : undefined,
      textAnalysis: text ? {
        suspiciousPatterns: ["Urgent action required", "Verify account", "Click immediately"],
        urgencyLevel: "High"
      } : undefined,
    };

    setResult(mockResult);
    setIsAnalyzing(false);
  };

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case "safe": return "text-success";
      case "suspicious": return "text-warning";
      case "threat": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getVerdictBg = (verdict: string) => {
    switch (verdict) {
      case "safe": return "bg-gradient-safe";
      case "suspicious": return "bg-gradient-to-r from-warning/20 to-background";
      case "threat": return "bg-gradient-threat";
      default: return "bg-card";
    }
  };

  return (
    <section id="detector" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-primary">Real-Time</span> Threat Analysis
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Enter a URL or paste suspicious text to analyze with our AI-powered detection system
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="p-6 space-y-6 border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 text-primary" />
                  Suspicious URL
                </label>
                <Input
                  type="url"
                  placeholder="https://suspicious-website.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="bg-background/50 border-border/50 focus:border-primary"
                />
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border/50" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">or</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  Email / Message Content
                </label>
                <Textarea
                  placeholder="Paste suspicious email or message content here..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={6}
                  className="bg-background/50 border-border/50 focus:border-primary resize-none"
                />
              </div>

              <Button
                onClick={analyzeContent}
                disabled={isAnalyzing}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5 mr-2" />
                    Analyze Threat
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Results Section */}
          <Card className={`p-6 space-y-6 border-border/50 backdrop-blur-sm transition-all duration-500 ${
            result ? getVerdictBg(result.verdict) : 'bg-card/50'
          }`}>
            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4 py-12">
                <div className="relative">
                  <Shield className="w-16 h-16 text-primary animate-pulse-slow" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                  </div>
                </div>
                <p className="text-lg text-muted-foreground">Running AI analysis...</p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Risk Score */}
                <div className="text-center space-y-2">
                  <div className="text-sm text-muted-foreground uppercase tracking-wide">Threat Level</div>
                  <div className={`text-6xl font-bold ${getVerdictColor(result.verdict)}`}>
                    {result.riskScore.toFixed(1)}%
                  </div>
                  <div className={`text-2xl font-semibold uppercase tracking-wider ${getVerdictColor(result.verdict)}`}>
                    {result.verdict}
                  </div>
                </div>

                {/* Confidence */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Confidence Level</span>
                    <span className="font-semibold">{result.confidence.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-1000 ease-out"
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                </div>

                {/* Reasoning */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <AlertCircle className="w-4 h-4 text-primary" />
                    AI Analysis
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {result.reasoning}
                  </p>
                </div>

                {/* Detailed Analysis */}
                {result.urlAnalysis && (
                  <div className="space-y-2 p-4 bg-background/30 rounded-lg">
                    <h4 className="font-semibold text-sm">URL Intelligence</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Domain Age:</span>
                        <span>{result.urlAnalysis.domainAge}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">TLS Security:</span>
                        <span>{result.urlAnalysis.tlsSecurity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Reputation:</span>
                        <span>{result.urlAnalysis.reputation}</span>
                      </div>
                    </div>
                  </div>
                )}

                {result.textAnalysis && (
                  <div className="space-y-2 p-4 bg-background/30 rounded-lg">
                    <h4 className="font-semibold text-sm">Text Intelligence</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Urgency Level:</span>
                        <span>{result.textAnalysis.urgencyLevel}</span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-muted-foreground">Suspicious Patterns:</span>
                        <ul className="list-disc list-inside space-y-1 text-destructive/80">
                          {result.textAnalysis.suspiciousPatterns.map((pattern, idx) => (
                            <li key={idx} className="text-xs">{pattern}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full space-y-4 py-12 text-center">
                <Shield className="w-16 h-16 text-muted-foreground/30" />
                <p className="text-lg text-muted-foreground">
                  Results will appear here after analysis
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DetectionForm;
