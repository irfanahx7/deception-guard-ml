-- Create detections table for live detection history
CREATE TABLE public.detections (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('url', 'email', 'text', 'script')),
  verdict TEXT NOT NULL CHECK (verdict IN ('safe', 'suspicious', 'threat')),
  risk_score DECIMAL(5,2) NOT NULL,
  confidence DECIMAL(5,2) NOT NULL,
  input_preview TEXT NOT NULL,
  reasoning TEXT,
  analysis_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create feedback table
CREATE TABLE public.feedback (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('bug', 'feature', 'improvement', 'other')),
  message TEXT NOT NULL,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.detections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

-- Detections policies
CREATE POLICY "Users can view their own detections"
ON public.detections
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own detections"
ON public.detections
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own detections"
ON public.detections
FOR DELETE
USING (auth.uid() = user_id);

-- Feedback policies
CREATE POLICY "Users can view their own feedback"
ON public.feedback
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create feedback"
ON public.feedback
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_detections_user_id ON public.detections(user_id);
CREATE INDEX idx_detections_created_at ON public.detections(created_at DESC);
CREATE INDEX idx_feedback_user_id ON public.feedback(user_id);