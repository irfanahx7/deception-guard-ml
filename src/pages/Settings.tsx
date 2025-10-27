import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Bell, Shield, Eye, Palette, Volume2, Type, Contrast } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Settings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Load settings from localStorage
  const [emailNotifications, setEmailNotifications] = useState(() => 
    localStorage.getItem('emailNotifications') !== 'false'
  );
  const [threatAlerts, setThreatAlerts] = useState(() => 
    localStorage.getItem('threatAlerts') !== 'false'
  );
  const [autoAnalysis, setAutoAnalysis] = useState(() => 
    localStorage.getItem('autoAnalysis') === 'true'
  );
  const [voiceEnabled, setVoiceEnabled] = useState(() => 
    localStorage.getItem('voiceEnabled') === 'true'
  );
  const [voiceSpeed, setVoiceSpeed] = useState(() => 
    parseFloat(localStorage.getItem('voiceSpeed') || '1')
  );
  const [fontSize, setFontSize] = useState(() => 
    localStorage.getItem('fontSize') || 'medium'
  );
  const [highContrast, setHighContrast] = useState(() => 
    localStorage.getItem('highContrast') === 'true'
  );
  const [reduceMotion, setReduceMotion] = useState(() => 
    localStorage.getItem('reduceMotion') === 'true'
  );

  // Apply settings
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--font-size-multiplier',
      fontSize === 'small' ? '0.875' : fontSize === 'large' ? '1.125' : '1'
    );
    
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    
    if (reduceMotion) {
      document.documentElement.style.setProperty('--transition-smooth', 'none');
    } else {
      document.documentElement.style.setProperty('--transition-smooth', 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)');
    }
  }, [fontSize, highContrast, reduceMotion]);

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('emailNotifications', emailNotifications.toString());
    localStorage.setItem('threatAlerts', threatAlerts.toString());
    localStorage.setItem('autoAnalysis', autoAnalysis.toString());
    localStorage.setItem('voiceEnabled', voiceEnabled.toString());
    localStorage.setItem('voiceSpeed', voiceSpeed.toString());
    localStorage.setItem('fontSize', fontSize);
    localStorage.setItem('highContrast', highContrast.toString());
    localStorage.setItem('reduceMotion', reduceMotion.toString());
    
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/50 py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Settings</h1>
            <p className="text-muted-foreground">Manage your account preferences and security settings</p>
          </div>

          {/* Notifications */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Notifications</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive email updates about your account</p>
                </div>
                <Switch
                  id="email-notifications"
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="threat-alerts">Threat Alerts</Label>
                  <p className="text-sm text-muted-foreground">Get notified when threats are detected</p>
                </div>
                <Switch
                  id="threat-alerts"
                  checked={threatAlerts}
                  onCheckedChange={setThreatAlerts}
                />
              </div>
            </div>
          </Card>

          {/* Security */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Security</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-analysis">Auto-Analysis Mode</Label>
                  <p className="text-sm text-muted-foreground">Automatically analyze suspicious content</p>
                </div>
                <Switch
                  id="auto-analysis"
                  checked={autoAnalysis}
                  onCheckedChange={setAutoAnalysis}
                />
              </div>
            </div>
          </Card>

          {/* Voice & Audio */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Volume2 className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Voice & Audio</h2>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="voice-enabled">Enable Voice Readout</Label>
                  <p className="text-sm text-muted-foreground">Automatically read analysis results aloud</p>
                </div>
                <Switch
                  id="voice-enabled"
                  checked={voiceEnabled}
                  onCheckedChange={setVoiceEnabled}
                />
              </div>

              <div className="space-y-2">
                <Label>Voice Speed: {voiceSpeed.toFixed(1)}x</Label>
                <Slider
                  value={[voiceSpeed]}
                  onValueChange={([value]) => setVoiceSpeed(value)}
                  min={0.5}
                  max={2}
                  step={0.1}
                  disabled={!voiceEnabled}
                />
                <p className="text-xs text-muted-foreground">Adjust how fast the voice reads results</p>
              </div>
            </div>
          </Card>

          {/* Accessibility */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Accessibility</h2>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Font Size</Label>
                <Select value={fontSize} onValueChange={setFontSize}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">
                      <div className="flex items-center gap-2">
                        <Type className="h-3 w-3" />
                        Small
                      </div>
                    </SelectItem>
                    <SelectItem value="medium">
                      <div className="flex items-center gap-2">
                        <Type className="h-4 w-4" />
                        Medium
                      </div>
                    </SelectItem>
                    <SelectItem value="large">
                      <div className="flex items-center gap-2">
                        <Type className="h-5 w-5" />
                        Large
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="high-contrast">High Contrast Mode</Label>
                  <p className="text-sm text-muted-foreground">Increase contrast for better visibility</p>
                </div>
                <Switch
                  id="high-contrast"
                  checked={highContrast}
                  onCheckedChange={setHighContrast}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="reduce-motion">Reduce Motion</Label>
                  <p className="text-sm text-muted-foreground">Minimize animations and transitions</p>
                </div>
                <Switch
                  id="reduce-motion"
                  checked={reduceMotion}
                  onCheckedChange={setReduceMotion}
                />
              </div>
            </div>
          </Card>

          {/* Appearance */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Appearance</h2>
            </div>
            
            <p className="text-sm text-muted-foreground">Theme customization coming soon</p>
          </Card>

          {/* Privacy & Security */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Privacy & Security</h2>
            </div>
            
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>✓ All data is encrypted end-to-end using AES-256</p>
              <p>✓ Your analysis history is stored securely and accessible only to you</p>
              <p>✓ We never share your information with third parties</p>
              <p>✓ Automatic session timeout after 30 minutes of inactivity</p>
              <p>✓ Regular security audits and vulnerability assessments</p>
              <p>✓ GDPR and CCPA compliant data handling</p>
            </div>
          </Card>

          <Button onClick={handleSave} className="w-full">
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
