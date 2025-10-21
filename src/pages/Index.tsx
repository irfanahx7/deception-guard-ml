import Hero from "@/components/Hero";
import DetectionForm from "@/components/DetectionForm";
import Features from "@/components/Features";
import DetectionHistory from "@/components/DetectionHistory";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <DetectionForm />
      <DetectionHistory />
    </main>
  );
};

export default Index;
