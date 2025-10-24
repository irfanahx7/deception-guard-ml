import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Clock, Zap, TrendingUp } from "lucide-react";

const DashboardStatus = () => {
  const [status, setStatus] = useState({
    online: true,
    lastScan: new Date(),
    responseTime: "1.2s",
    activeUsers: 247
  });

  useEffect(() => {
    // Update last scan time every minute
    const interval = setInterval(() => {
      setStatus(prev => ({ ...prev, lastScan: new Date() }));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const getTimeSince = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return "Just now";
    if (minutes === 1) return "1 min ago";
    if (minutes < 60) return `${minutes} mins ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours === 1) return "1 hour ago";
    return `${hours} hours ago`;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">System Status</p>
            <Badge variant={status.online ? "default" : "destructive"} className="text-xs">
              {status.online ? "Online" : "Offline"}
            </Badge>
          </div>
          <Activity className={`w-8 h-8 ${status.online ? "text-success" : "text-destructive"}`} />
        </div>
      </Card>

      <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Last Scan</p>
            <p className="text-sm font-semibold">{getTimeSince(status.lastScan)}</p>
          </div>
          <Clock className="w-8 h-8 text-primary" />
        </div>
      </Card>

      <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Response Time</p>
            <p className="text-sm font-semibold">{status.responseTime}</p>
          </div>
          <Zap className="w-8 h-8 text-warning" />
        </div>
      </Card>

      <Card className="p-4 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Active Users</p>
            <p className="text-sm font-semibold">{status.activeUsers}</p>
          </div>
          <TrendingUp className="w-8 h-8 text-success" />
        </div>
      </Card>
    </div>
  );
};

export default DashboardStatus;