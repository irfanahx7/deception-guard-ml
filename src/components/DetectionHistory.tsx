import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, CheckCircle, AlertCircle, Clock, Database, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface HistoryItem {
  id: string;
  timestamp: Date;
  type: "url" | "email" | "text" | "script";
  verdict: "safe" | "suspicious" | "threat";
  riskScore: number;
  preview: string;
}

interface Alert {
  id: string;
  severity: "high" | "medium" | "low";
  message: string;
  timestamp: Date;
  status: "active" | "resolved";
}

const DetectionHistory = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "a1",
      severity: "high",
      message: "3 high-risk phishing attempts detected in last hour",
      timestamp: new Date(Date.now() - 180000),
      status: "active"
    },
    {
      id: "a2",
      severity: "medium",
      message: "New phishing campaign targeting financial sector detected",
      timestamp: new Date(Date.now() - 7200000),
      status: "active"
    },
    {
      id: "a3",
      severity: "low",
      message: "Model accuracy improved to 96.8% after latest training",
      timestamp: new Date(Date.now() - 86400000),
      status: "resolved"
    },
  ]);

  const [stats, setStats] = useState({
    totalScans: 0,
    threatsBlocked: 0,
    avgResponseTime: "1.2s",
    modelAccuracy: 96.8
  });

  useEffect(() => {
    if (user) {
      loadHistory();
      loadStats();
      
      // Subscribe to realtime changes
      const channel = supabase
        .channel('detections-changes')
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'detections',
            filter: `user_id=eq.${user.id}`
          },
          () => {
            loadHistory();
            loadStats();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user]);

  const loadHistory = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("detections")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(10);

      if (error) throw error;

      if (data) {
        setHistory(data.map(d => ({
          id: d.id,
          timestamp: new Date(d.created_at),
          type: d.type as "url" | "email" | "text" | "script",
          verdict: d.verdict as "safe" | "suspicious" | "threat",
          riskScore: Number(d.risk_score),
          preview: d.input_preview
        })));
      }
    } catch (error) {
      console.error("Error loading history:", error);
    }
  };

  const loadStats = async () => {
    if (!user) return;

    try {
      const { count: totalScans } = await supabase
        .from("detections")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id);

      const { count: threatsBlocked } = await supabase
        .from("detections")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("verdict", "threat");

      setStats(prev => ({
        ...prev,
        totalScans: totalScans || 0,
        threatsBlocked: threatsBlocked || 0
      }));
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case "safe":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "suspicious":
        return <AlertCircle className="w-4 h-4 text-warning" />;
      case "threat":
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default:
        return null;
    }
  };

  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case "medium":
        return <AlertCircle className="w-4 h-4 text-warning" />;
      case "low":
        return <CheckCircle className="w-4 h-4 text-success" />;
      default:
        return null;
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Live <span className="text-primary">Intelligence</span> Dashboard
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time detection history, active alerts, and system performance metrics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-primary" />
              <div>
                <div className="text-2xl font-bold">{stats.totalScans}</div>
                <div className="text-xs text-muted-foreground">Total Scans</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-destructive" />
              <div>
                <div className="text-2xl font-bold">{stats.threatsBlocked}</div>
                <div className="text-xs text-muted-foreground">Threats Blocked</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-primary" />
              <div>
                <div className="text-2xl font-bold">{stats.avgResponseTime}</div>
                <div className="text-xs text-muted-foreground">Avg Response</div>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-success" />
              <div>
                <div className="text-2xl font-bold">{stats.modelAccuracy}%</div>
                <div className="text-xs text-muted-foreground">Accuracy</div>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Detection History */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Detection History
            </h3>
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-3">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-lg bg-background/50 border border-border/50 hover:border-primary/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getVerdictIcon(item.verdict)}
                        <Badge variant="outline" className="text-xs">
                          {item.type.toUpperCase()}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {formatTimestamp(item.timestamp)}
                        </span>
                      </div>
                      <span className={`text-sm font-semibold ${
                        item.verdict === "threat" ? "text-destructive" :
                        item.verdict === "suspicious" ? "text-warning" :
                        "text-success"
                      }`}>
                        {item.riskScore.toFixed(1)}%
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {item.preview}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>

          {/* Active Alerts */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-primary" />
              Active Alerts & Problems
            </h3>
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-lg border transition-colors ${
                      alert.status === "active"
                        ? "bg-background/50 border-border/50"
                        : "bg-background/30 border-border/30 opacity-60"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {getAlertIcon(alert.severity)}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <Badge
                            variant={alert.severity === "high" ? "destructive" : "outline"}
                            className="text-xs"
                          >
                            {alert.severity.toUpperCase()}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {formatTimestamp(alert.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm mt-2">{alert.message}</p>
                        {alert.status === "resolved" && (
                          <Badge variant="outline" className="text-xs mt-2">
                            RESOLVED
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </Card>
        </div>

        {/* Problems & Limitations Section */}
        <Card className="mt-6 p-6 bg-card/50 backdrop-blur-sm border-border/50">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-warning" />
            Current Limitations & Challenges
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm text-warning">Known Issues:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Zero-day phishing campaigns may evade detection initially</li>
                <li>• Image-based phishing requires OCR preprocessing</li>
                <li>• Multi-language support limited to 12 languages</li>
                <li>• Real-time analysis latency: ~1.2-2.5s per request</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-sm text-success">Active Improvements:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Continual learning pipeline in progress</li>
                <li>• Expanding threat intelligence feeds integration</li>
                <li>• Implementing SHAP/LIME explainability module</li>
                <li>• Optimizing ensemble model weighting algorithm</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default DetectionHistory;
