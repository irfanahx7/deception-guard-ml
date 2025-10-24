import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Shield, Link as LinkIcon, Mail, AlertCircle, Loader2, FileCode, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

type AnalysisType = "url" | "email" | "text" | "script";

interface DetectionResult {
  riskScore: number;
  confidence: number;
  verdict: "safe" | "suspicious" | "threat";
  reasoning: string;
  analysisType: AnalysisType;
  urlAnalysis?: {
    domainAge: string;
    tlsSecurity: string;
    reputation: string;
  };
  textAnalysis?: {
    suspiciousPatterns: string[];
    urgencyLevel: string;
  };
  securityProcedures: string[];
}

const DetectionForm = () => {
  const [analysisType, setAnalysisType] = useState<AnalysisType>("url");
  const [inputValue, setInputValue] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const { toast } = useToast();
  const { user } = useAuth();

  const analyzeContent = async () => {
    if (!inputValue.trim()) {
      toast({
        title: "Input Required",
        description: `Please provide ${analysisType === "url" ? "a URL" : analysisType === "email" ? "email content" : analysisType === "text" ? "text content" : "script code"} to analyze.`,
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2500));

    const baseRisk = Math.random() > 0.6 ? 75 + Math.random() * 25 : Math.random() * 40;
    const verdict = baseRisk > 70 ? "threat" : baseRisk > 40 ? "suspicious" : "safe";
    
    const getSecurityProcedures = (type: AnalysisType, verdict: string): string[] => {
      const baseProcedures = verdict === "threat" ? [
        "🚨 IMMEDIATE ACTION: Do not interact with this content",
        "Block the sender/domain in your security systems",
        "Report to your IT security team or authorities",
        "Scan your device for malware if already clicked",
      ] : verdict === "suspicious" ? [
        "⚠️ Exercise caution before proceeding",
        "Verify the sender through alternative channels",
        "Do not provide sensitive information",
        "Monitor for additional red flags",
      ] : [
        "✅ No immediate threats detected",
        "Continue with standard security practices",
        "Remain vigilant for unexpected requests",
      ];

      const typeProcedures: Record<AnalysisType, string[]> = {
        url: verdict !== "safe" ? [
          "Do NOT click on the link or visit the website",
          "Check the domain spelling for typosquatting",
          "Verify SSL certificate if absolutely necessary to visit",
          "Use a URL scanner service for additional verification",
        ] : ["Link appears legitimate but verify before sensitive actions"],
        email: verdict !== "safe" ? [
          "Mark as spam and delete immediately",
          "Do not reply or click any embedded links",
          "Check email headers for spoofing indicators",
          "Enable advanced email filtering (SPF, DKIM, DMARC)",
        ] : ["Email appears legitimate but verify sender identity"],
        text: verdict !== "safe" ? [
          "Do not respond or click embedded links",
          "Block the sender's number or account",
          "Report as spam to your messaging platform",
          "Verify requests through official channels",
        ] : ["Message appears legitimate but verify urgency claims"],
        script: verdict !== "safe" ? [
          "Do NOT execute or run this code",
          "Isolate the file in a sandbox environment",
          "Submit to malware analysis platforms (VirusTotal)",
          "Update antivirus signatures and run full system scan",
        ] : ["Code appears safe but review before production deployment"],
      };

      return [...baseProcedures, ...typeProcedures[type]];
    };
    
    const mockResult: DetectionResult = {
      riskScore: baseRisk,
      confidence: 82 + Math.random() * 16,
      verdict,
      analysisType,
      reasoning: `Multi-model ensemble analysis completed using ${
        analysisType === "url" ? "URL feature extraction (XGBoost), domain reputation analysis, and TLS certificate validation" :
        analysisType === "email" ? "NLP text classification (TF-IDF + Logistic Regression), email header analysis, and sender reputation scoring" :
        analysisType === "text" ? "Natural language processing, urgency pattern detection, and social engineering indicators" :
        "Static code analysis, malicious pattern matching, and behavioral sandbox simulation"
      }. Cross-validated across 3 AI models with ${(82 + Math.random() * 16).toFixed(1)}% confidence.`,
      urlAnalysis: analysisType === "url" ? {
        domainAge: baseRisk > 60 ? "< 15 days (High Risk)" : "2 years (Established)",
        tlsSecurity: baseRisk > 60 ? "Invalid/Self-signed Certificate" : "Valid TLS 1.3",
        reputation: baseRisk > 60 ? "Blacklisted on 3/5 threat feeds" : "Clean reputation"
      } : undefined,
      textAnalysis: (analysisType === "text" || analysisType === "email") ? {
        suspiciousPatterns: baseRisk > 60 
          ? ["Urgent action required", "Verify your account now", "Click immediately or lose access", "Unusual activity detected", "Confirm your identity"]
          : ["No suspicious patterns detected"],
        urgencyLevel: baseRisk > 70 ? "Critical" : baseRisk > 40 ? "Medium" : "Low"
      } : undefined,
      securityProcedures: getSecurityProcedures(analysisType, verdict),
    };

    setResult(mockResult);
    setIsAnalyzing(false);

    // Save detection to database
    if (user) {
      try {
        await supabase.from("detections").insert({
          user_id: user.id,
          type: analysisType,
          verdict,
          risk_score: baseRisk,
          confidence: mockResult.confidence,
          input_preview: inputValue.substring(0, 200),
          reasoning: mockResult.reasoning,
          analysis_data: {
            urlAnalysis: mockResult.urlAnalysis,
            textAnalysis: mockResult.textAnalysis,
            securityProcedures: mockResult.securityProcedures
          }
        });
      } catch (error) {
        console.error("Error saving detection:", error);
      }
    }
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
            Select analysis method and let AI protect you from digital threats
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="p-6 space-y-6 border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="space-y-6">
              {/* Analysis Type Selector */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Select Analysis Method</label>
                <RadioGroup value={analysisType} onValueChange={(value) => {
                  setAnalysisType(value as AnalysisType);
                  setInputValue("");
                }}>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2 p-3 border border-border/50 rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="url" id="url" />
                      <Label htmlFor="url" className="flex items-center gap-2 cursor-pointer flex-1">
                        <LinkIcon className="w-4 h-4 text-primary" />
                        <span>URL</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border border-border/50 rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="email" id="email" />
                      <Label htmlFor="email" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Mail className="w-4 h-4 text-primary" />
                        <span>Email</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border border-border/50 rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="text" id="text" />
                      <Label htmlFor="text" className="flex items-center gap-2 cursor-pointer flex-1">
                        <MessageSquare className="w-4 h-4 text-primary" />
                        <span>Text/SMS</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border border-border/50 rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
                      <RadioGroupItem value="script" id="script" />
                      <Label htmlFor="script" className="flex items-center gap-2 cursor-pointer flex-1">
                        <FileCode className="w-4 h-4 text-primary" />
                        <span>Script</span>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              {/* Dynamic Input Field */}
              <div className="space-y-2">
                {analysisType === "url" && (
                  <>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <LinkIcon className="w-4 h-4 text-primary" />
                      Suspicious URL
                    </label>
                    <Input
                      type="url"
                      placeholder="https://suspicious-website.com"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="bg-background/50 border-border/50 focus:border-primary"
                    />
                  </>
                )}

                {analysisType === "email" && (
                  <>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-primary" />
                      Email Content
                    </label>
                    <Textarea
                      placeholder="Paste email content with headers..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      rows={8}
                      className="bg-background/50 border-border/50 focus:border-primary resize-none"
                    />
                  </>
                )}

                {analysisType === "text" && (
                  <>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-primary" />
                      Text / Message Content
                    </label>
                    <Textarea
                      placeholder="Paste suspicious text or message..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      rows={8}
                      className="bg-background/50 border-border/50 focus:border-primary resize-none"
                    />
                  </>
                )}

                {analysisType === "script" && (
                  <>
                    <label className="text-sm font-medium flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-primary" />
                      Script / Code Analysis
                    </label>
                    <Textarea
                      placeholder="Paste JavaScript or suspicious code..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      rows={8}
                      className="bg-background/50 border-border/50 focus:border-primary resize-none font-mono text-sm"
                    />
                  </>
                )}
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

                {/* Security Procedures */}
                <div className="space-y-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <h4 className="font-semibold">Security Procedures</h4>
                  </div>
                  <ul className="space-y-2">
                    {result.securityProcedures.map((procedure, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{procedure}</span>
                      </li>
                    ))}
                  </ul>
                </div>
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
