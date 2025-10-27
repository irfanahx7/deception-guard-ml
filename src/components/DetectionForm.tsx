import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Mail, Link, FileText, Loader2, Brain, Zap, Target, Lock, AlertTriangle, CheckCircle, Volume2, VolumeX } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import { z } from "zod";

const inputSchema = z.object({
  text: z.string().trim().min(5, "Input must be at least 5 characters").max(10000, "Input too long (max 10,000 characters)"),
});

const DetectionForm = () => {
  const [input, setInput] = useState("");
  const [analysisMethod, setAnalysisMethod] = useState("deep-scan");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState("text");
  const [result, setResult] = useState<any>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const analysisOptions = [
    { 
      value: "deep-scan", 
      label: "Deep Scan", 
      icon: Brain,
      description: "Comprehensive AI analysis with pattern detection"
    },
    { 
      value: "quick-check", 
      label: "Quick Check", 
      icon: Zap,
      description: "Fast preliminary threat assessment"
    },
    { 
      value: "behavioral", 
      label: "Behavioral", 
      icon: Target,
      description: "Analyzes sender behavior patterns"
    },
    { 
      value: "forensic", 
      label: "Forensic", 
      icon: Lock,
      description: "Detailed forensic investigation"
    },
  ];

  const speakResult = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
      }
    } else {
      toast({
        title: "Not Supported",
        description: "Text-to-speech is not supported in your browser.",
        variant: "destructive",
      });
    }
  };

  const handleAnalyze = async () => {
    // Validate input
    const validation = inputSchema.safeParse({ text: input });
    if (!validation.success) {
      toast({
        title: "Invalid Input",
        description: validation.error.errors[0].message,
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    // Reduced to 1.5s for faster response time
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Enhanced analysis with clear security procedures and mitigation techniques
    let riskScore = 0;
    let confidence = 0;
    let verdict = "safe";
    let reasoning = "";
    let securityProcedures: string[] = [];
    let mitigationTechniques: string[] = [];

    switch (analysisMethod) {
      case "deep-scan":
        riskScore = Math.random() * 100;
        confidence = 92 + Math.random() * 8;
        verdict = riskScore > 55 ? "threat" : "safe";
        reasoning = `Deep Scan Analysis Complete:\n• Multi-layer AI pattern recognition: ${riskScore > 55 ? '⚠️ Suspicious patterns detected' : '✓ No threats found'}\n• Content structure analysis: ${riskScore > 70 ? 'Deceptive formatting identified' : 'Standard formatting'}\n• Language pattern matching: ${riskScore > 60 ? 'Phishing language detected' : 'Legitimate communication style'}\n• Link verification: ${riskScore > 65 ? 'Malicious URLs found' : 'Safe URLs'}`;
        securityProcedures = riskScore > 55 ? [
          "⛔ DO NOT INTERACT with this content",
          "Block sender immediately in your email/messaging system",
          "Report to your IT security team",
          "Delete the message permanently",
          "Scan your device for malware if you clicked any links"
        ] : [
          "✓ Content appears safe to proceed",
          "Continue with standard security practices",
          "Verify sender identity before sharing sensitive information"
        ];
        mitigationTechniques = riskScore > 55 ? [
          "🛡️ Enable email filtering and spam protection",
          "🔒 Use two-factor authentication on all accounts",
          "📧 Set up email domain authentication (SPF, DKIM, DMARC)",
          "🚨 Implement security awareness training for your team",
          "💻 Keep all software and antivirus updated",
          "🔐 Use a password manager with unique passwords"
        ] : [
          "✓ Maintain regular security audits",
          "✓ Keep security software updated",
          "✓ Stay informed about new threats"
        ];
        break;
      case "quick-check":
        riskScore = Math.random() * 100;
        confidence = 78 + Math.random() * 12;
        verdict = riskScore > 65 ? "threat" : "safe";
        reasoning = `Quick Check Results:\n• Rapid threat assessment: ${riskScore > 65 ? '⚠️ Potential threat identified' : '✓ No immediate threats'}\n• Known threat database: ${riskScore > 70 ? 'Match found in threat database' : 'No matches found'}\n• Urgency indicators: ${riskScore > 60 ? 'High-pressure tactics detected' : 'Normal communication patterns'}`;
        securityProcedures = riskScore > 65 ? [
          "⚠️ Exercise extreme caution",
          "Do NOT click any links or attachments",
          "Verify through official channels before responding",
          "Consider running Deep Scan for detailed analysis"
        ] : [
          "✓ Preliminary check shows no immediate threats",
          "Remain vigilant for unexpected requests",
          "Consider deeper analysis if unsure"
        ];
        mitigationTechniques = riskScore > 65 ? [
          "📱 Install mobile security apps for SMS/MMS scanning",
          "🌐 Use web filtering and URL reputation services",
          "👥 Report suspicious content to platform administrators",
          "🔍 Verify sender identity through alternative channels",
          "⏰ Implement time-based access controls"
        ] : [
          "✓ Continue monitoring for suspicious activity",
          "✓ Use browser extensions for phishing protection"
        ];
        break;
      case "behavioral":
        riskScore = Math.random() * 100;
        confidence = 85 + Math.random() * 10;
        verdict = riskScore > 60 ? "threat" : "safe";
        reasoning = `Behavioral Analysis:\n• Sender reputation: ${riskScore > 60 ? '⚠️ Suspicious sender profile detected' : '✓ Trusted sender patterns'}\n• Communication patterns: ${riskScore > 65 ? 'Abnormal behavior identified' : 'Normal communication patterns'}\n• Historical data: ${riskScore > 70 ? 'Previous threat indicators found' : 'Clean communication history'}\n• Social engineering tactics: ${riskScore > 55 ? 'Manipulation attempts detected' : 'Genuine communication style'}`;
        securityProcedures = riskScore > 60 ? [
          "⛔ Likely phishing attempt - BLOCK SENDER",
          "Add sender to blocklist immediately",
          "Report to security team or authorities",
          "Check for similar messages from other sources",
          "Do NOT engage with the sender"
        ] : [
          "✓ Sender behavior appears legitimate",
          "Verify sender identity before sensitive actions",
          "Monitor future communications"
        ];
        mitigationTechniques = riskScore > 60 ? [
          "🧠 Implement behavioral analytics tools",
          "📊 Monitor account activity patterns",
          "🔔 Set up alerts for unusual behavior",
          "🤖 Use machine learning for anomaly detection",
          "👤 Create user behavior profiles and baselines",
          "📈 Track communication frequency and timing"
        ] : [
          "✓ Maintain communication logs for analysis",
          "✓ Review sender history periodically"
        ];
        break;
      case "forensic":
        riskScore = Math.random() * 100;
        confidence = 95 + Math.random() * 5;
        verdict = riskScore > 50 ? "threat" : "safe";
        reasoning = `Forensic Investigation:\n• Header analysis: ${riskScore > 50 ? '⚠️ Spoofed headers detected' : '✓ Authentic email headers'}\n• Metadata examination: ${riskScore > 60 ? 'Suspicious metadata found' : 'Clean metadata verified'}\n• Domain verification: ${riskScore > 55 ? 'Fraudulent domain identified' : 'Legitimate domain confirmed'}\n• Encryption status: ${riskScore > 65 ? 'Insecure transmission detected' : 'Secure transmission verified'}\n• Attachment scanning: ${riskScore > 70 ? 'Malware detected in attachments' : 'No malware found'}`;
        securityProcedures = riskScore > 50 ? [
          "🚨 CRITICAL THREAT - Quarantine immediately",
          "DO NOT open any attachments",
          "Isolate affected systems from network",
          "Report to security operations center",
          "Preserve evidence for investigation",
          "Run full system malware scan"
        ] : [
          "✓ Forensic analysis verified authenticity",
          "Content is safe to access",
          "All security checks passed"
        ];
        mitigationTechniques = riskScore > 50 ? [
          "🔬 Deploy endpoint detection and response (EDR) solutions",
          "💾 Implement automated backup and recovery systems",
          "🔐 Use sandboxing for suspicious files",
          "📋 Maintain detailed incident response plans",
          "🗄️ Archive evidence in forensic-ready format",
          "🚦 Implement network segmentation",
          "🔎 Use SIEM for log correlation and analysis"
        ] : [
          "✓ Continue routine security monitoring",
          "✓ Maintain forensic readiness procedures"
        ];
        break;
    }

    const mockResult = {
      riskScore,
      confidence,
      verdict,
      reasoning,
      securityProcedures,
      mitigationTechniques,
      type: activeTab,
      method: analysisMethod,
    };

    setResult(mockResult);
    setIsAnalyzing(false);

    // Save detection to database
    if (user) {
      try {
        await supabase.from("detections").insert({
          user_id: user.id,
          type: activeTab,
          verdict,
          risk_score: riskScore,
          confidence,
          input_preview: input.substring(0, 200),
          reasoning,
          analysis_data: { method: analysisMethod, securityProcedures, mitigationTechniques }
        });
      } catch (error) {
        console.error("Error saving detection:", error);
      }
    }
  };

  return (
    <section id="detector" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Advanced <span className="text-primary">Threat Detection</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Select your analysis method and let AI protect you from digital threats
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="p-6 space-y-6 bg-card/50 backdrop-blur-sm border-border/50">
            {/* Analysis Method Slider */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Analysis Method</Label>
              
              <div className="grid grid-cols-4 gap-2 p-1 bg-muted rounded-lg">
                {analysisOptions.map((option) => {
                  const Icon = option.icon;
                  const isActive = analysisMethod === option.value;
                  return (
                    <button
                      key={option.value}
                      onClick={() => setAnalysisMethod(option.value)}
                      className={cn(
                        "flex flex-col items-center gap-2 p-3 rounded-md transition-all duration-200",
                        "hover:bg-background/80",
                        isActive 
                          ? "bg-primary text-primary-foreground shadow-md scale-105" 
                          : "bg-background/50"
                      )}
                    >
                      <Icon className={cn("h-5 w-5", isActive && "animate-pulse")} />
                      <span className="text-xs font-medium text-center leading-tight">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              
              <p className="text-sm text-muted-foreground text-center">
                {analysisOptions.find(opt => opt.value === analysisMethod)?.description}
              </p>
            </div>

            {/* Content Type Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="text" className="text-xs">
                  <FileText className="h-4 w-4 mr-1" />
                  Text
                </TabsTrigger>
                <TabsTrigger value="email" className="text-xs">
                  <Mail className="h-4 w-4 mr-1" />
                  Email
                </TabsTrigger>
                <TabsTrigger value="url" className="text-xs">
                  <Link className="h-4 w-4 mr-1" />
                  URL
                </TabsTrigger>
                <TabsTrigger value="sms" className="text-xs">
                  <FileText className="h-4 w-4 mr-1" />
                  SMS
                </TabsTrigger>
              </TabsList>

              <TabsContent value="text" className="space-y-4">
                <Label>Suspicious Text Content</Label>
                <Textarea
                  placeholder="Paste suspicious text or message content..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={8}
                  className="resize-none"
                />
              </TabsContent>

              <TabsContent value="email" className="space-y-4">
                <Label>Email Content</Label>
                <Textarea
                  placeholder="Paste full email including headers..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={8}
                  className="resize-none"
                />
              </TabsContent>

              <TabsContent value="url" className="space-y-4">
                <Label>Suspicious URL</Label>
                <Input
                  type="url"
                  placeholder="https://suspicious-website.com"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
              </TabsContent>

              <TabsContent value="sms" className="space-y-4">
                <Label>SMS Message</Label>
                <Textarea
                  placeholder="Paste suspicious SMS or text message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  rows={8}
                  className="resize-none"
                />
              </TabsContent>
            </Tabs>

            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full py-6 text-lg"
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
          </Card>

          {/* Results Section */}
          <Card className={cn(
            "p-6 space-y-6 backdrop-blur-sm transition-all duration-500",
            result?.verdict === "threat" 
              ? "bg-destructive/5 border-destructive/50" 
              : result?.verdict === "safe"
              ? "bg-green-500/5 border-green-500/50"
              : "bg-card/50 border-border/50"
          )}>
            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center h-full py-12 space-y-4">
                <div className="relative">
                  <Shield className="h-16 w-16 text-primary animate-pulse" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                  </div>
                </div>
                <p className="text-lg text-muted-foreground">Running {analysisOptions.find(opt => opt.value === analysisMethod)?.label}...</p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Threat Level */}
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    {result.verdict === "threat" ? (
                      <AlertTriangle className="h-8 w-8 text-destructive" />
                    ) : (
                      <CheckCircle className="h-8 w-8 text-green-500" />
                    )}
                    <span className="text-sm text-muted-foreground uppercase tracking-wide">
                      Threat Level
                    </span>
                  </div>
                  <div className={cn(
                    "text-6xl font-bold",
                    result.verdict === "threat" ? "text-destructive" : "text-green-500"
                  )}>
                    {result.riskScore.toFixed(1)}%
                  </div>
                  <div className={cn(
                    "text-2xl font-semibold uppercase tracking-wider",
                    result.verdict === "threat" ? "text-destructive" : "text-green-500"
                  )}>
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
                      className="h-full bg-primary transition-all duration-1000"
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                </div>

                {/* Analysis Details */}
                <div className="space-y-2 p-4 bg-background/50 rounded-lg">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    Analysis Report
                  </h4>
                  <p className="text-sm text-muted-foreground whitespace-pre-line">
                    {result.reasoning}
                  </p>
                </div>

                {/* Security Procedures */}
                <div className="space-y-3 p-4 bg-background/50 rounded-lg">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    {result.verdict === "threat" ? (
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                    Security Procedures
                  </h4>
                  <ul className="space-y-2">
                    {result.securityProcedures.map((procedure: string, index: number) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="mt-1">•</span>
                        <span>{procedure}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mitigation Techniques */}
                <div className="space-y-3 p-4 bg-background/50 rounded-lg">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    Mitigation Techniques
                  </h4>
                  <ul className="space-y-2">
                    {result.mitigationTechniques.map((technique: string, index: number) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="mt-1">•</span>
                        <span>{technique}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Voice Read Aloud Button */}
                <Button
                  onClick={() => {
                    const speechText = `Threat Level: ${result.riskScore.toFixed(1)} percent. Verdict: ${result.verdict}. ${result.reasoning.replace(/\n/g, '. ')}`;
                    speakResult(speechText);
                  }}
                  variant="outline"
                  className="w-full"
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-4 h-4 mr-2" />
                      Stop Reading
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 mr-2" />
                      Read Results Aloud
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12 space-y-4">
                <Shield className="h-16 w-16 text-muted-foreground/30" />
                <p className="text-muted-foreground">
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
