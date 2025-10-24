import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import Hero from "@/components/Hero";
import DetectionForm from "@/components/DetectionForm";
import Features from "@/components/Features";
import DetectionHistory from "@/components/DetectionHistory";
import ChatAssistant from "@/components/ChatAssistant";
import DashboardStatus from "@/components/DashboardStatus";
import FeedbackModal from "@/components/FeedbackModal";
import TroubleshootModal from "@/components/TroubleshootModal";
import { MessageCircle, HelpCircle, User } from "lucide-react";

const Index = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [showFeedback, setShowFeedback] = useState(false);
  const [showTroubleshoot, setShowTroubleshoot] = useState(false);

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
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        <Button onClick={() => navigate('/profile')} variant="outline" size="sm">
          <User className="w-4 h-4 mr-2" />
          Profile
        </Button>
        <Button onClick={() => setShowFeedback(true)} variant="outline" size="sm">
          <MessageCircle className="w-4 h-4 mr-2" />
          Feedback
        </Button>
        <Button onClick={() => setShowTroubleshoot(true)} variant="outline" size="sm">
          <HelpCircle className="w-4 h-4 mr-2" />
          Troubleshoot
        </Button>
        <Button onClick={signOut} variant="outline" size="sm">
          Sign Out
        </Button>
      </div>
      <Hero />
      <Features />
      <div className="container mx-auto max-w-7xl px-4">
        <DashboardStatus />
      </div>
      <DetectionForm />
      <DetectionHistory />
      <ChatAssistant />
      <FeedbackModal open={showFeedback} onOpenChange={setShowFeedback} />
      <TroubleshootModal open={showTroubleshoot} onOpenChange={setShowTroubleshoot} />
    </main>
  );
};

export default Index;
