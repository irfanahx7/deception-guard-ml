import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { HelpCircle, AlertCircle, CheckCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface TroubleshootModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const TroubleshootModal = ({ open, onOpenChange }: TroubleshootModalProps) => {
  const troubleshootItems = [
    {
      question: "Detection results seem inaccurate",
      answer: "Our AI model has 99.8% accuracy, but no system is perfect. Factors affecting accuracy:\n\n• Novel phishing techniques not yet in training data\n• Legitimate emails with urgency keywords triggering false positives\n• Image-based phishing requiring OCR preprocessing\n\nTo improve results: Provide more context, use multiple analysis types, or report false positives to help our model learn."
    },
    {
      question: "Analysis is taking too long",
      answer: "Normal analysis time is 1.2-2.5 seconds. If experiencing delays:\n\n• Check your internet connection\n• Large input text/scripts may take longer\n• Multiple simultaneous analyses may queue\n• Try refreshing the page\n\nIf issues persist, our servers may be experiencing high load. Please wait a moment and try again."
    },
    {
      question: "Cannot submit detection request",
      answer: "Common causes and solutions:\n\n• Empty input field - Ensure you've entered content to analyze\n• Invalid URL format - Check URL structure (must include http:// or https://)\n• Session expired - Sign out and sign back in\n• Browser extensions blocking requests - Try disabling ad blockers\n\nIf none of these work, try a different browser or device."
    },
    {
      question: "Understanding risk scores",
      answer: "Risk scores explained:\n\n• 0-40%: SAFE - No immediate threats detected\n• 41-70%: SUSPICIOUS - Exercise caution, verify sender\n• 71-100%: THREAT - High risk, do not interact\n\nConfidence levels indicate AI certainty:\n• >90%: Very confident in assessment\n• 80-90%: Confident with minor uncertainty\n• <80%: Less certain, manual review recommended"
    },
    {
      question: "Detection history not showing",
      answer: "To view detection history:\n\n• Must be signed in to your account\n• Guest accounts have limited history\n• History is stored per user\n• Scroll down to 'Live Intelligence Dashboard' section\n\nIf still not visible:\n• Clear browser cache and cookies\n• Ensure you're not in incognito/private mode\n• Check if you're signed into the correct account"
    },
    {
      question: "AI Chat Assistant not responding",
      answer: "Troubleshooting the chat assistant:\n\n• Check internet connection\n• Rate limits may apply during high usage\n• Try refreshing the page\n• Close and reopen the chat window\n• Clear recent messages and start new conversation\n\nThe assistant requires an active session. If problems persist, sign out and back in."
    },
    {
      question: "False positive/negative detection",
      answer: "If you believe the AI made an incorrect assessment:\n\n• Use the feedback feature to report it\n• Provide details about why you think it's incorrect\n• Include the input content if safe to share\n• Check if there are unusual formatting or encoding issues\n\nYour feedback helps improve our model accuracy. We review all reported cases and update our training data accordingly."
    }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <HelpCircle className="h-6 w-6 text-primary" />
            Troubleshooting Guide
          </DialogTitle>
          <DialogDescription>
            Common issues and solutions for using the phishing detection platform
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="flex items-start gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Need More Help?</p>
              <p className="text-sm text-muted-foreground">
                If your issue isn't covered here, use the Feedback button to contact our support team
                or try the AI Chat Assistant for real-time help.
              </p>
            </div>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {troubleshootItems.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`}>
                <AccordionTrigger className="text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                    {item.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="flex items-start gap-3 p-4 bg-success/10 border border-success/20 rounded-lg mt-6">
            <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Quick Tips</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Always sign in to access full features and history</li>
                <li>Use specific, complete inputs for best results</li>
                <li>Check multiple input types for comprehensive analysis</li>
                <li>Report false positives to help improve accuracy</li>
              </ul>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TroubleshootModal;