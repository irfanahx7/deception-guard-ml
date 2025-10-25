import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import DetectionForm from "@/components/DetectionForm";
import DetectionHistory from "@/components/DetectionHistory";
import DashboardStatus from "@/components/DashboardStatus";
import ChatAssistant from "@/components/ChatAssistant";
import UserMenu from "@/components/UserMenu";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const handleOpenChat = () => {
    const chatButton = document.querySelector('[data-chat-trigger]') as HTMLButtonElement;
    chatButton?.click();
  };

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="h-8 w-8 text-primary" />
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full animate-pulse" />
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                PhishGuard AI
              </span>
              <p className="text-xs text-muted-foreground">Advanced Threat Detection</p>
            </div>
          </div>
          
          {user && <UserMenu onOpenChat={handleOpenChat} />}
        </div>
      </header>

      <div className="pt-20">
        <Hero />
        <Features />
        <div className="container mx-auto max-w-7xl px-4">
          <DashboardStatus />
        </div>
        <DetectionForm />
        <DetectionHistory />
      </div>

      <ChatAssistant />
    </main>
  );
};

export default Index;
