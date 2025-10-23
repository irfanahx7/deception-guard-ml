import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import Hero from "@/components/Hero";
import DetectionForm from "@/components/DetectionForm";
import Features from "@/components/Features";
import DetectionHistory from "@/components/DetectionHistory";

const Index = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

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
      <div className="absolute top-4 right-4 z-50">
        <Button onClick={signOut} variant="outline">
          Sign Out
        </Button>
      </div>
      <Hero />
      <Features />
      <DetectionForm />
      <DetectionHistory />
    </main>
  );
};

export default Index;
