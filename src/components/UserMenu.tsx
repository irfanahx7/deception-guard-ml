import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, MessageCircle, MessageSquare, Bug, Settings, LogOut } from "lucide-react";
import FeedbackModal from "./FeedbackModal";
import TroubleshootModal from "./TroubleshootModal";

interface UserMenuProps {
  onOpenChat: () => void;
}

const UserMenu = ({ onOpenChat }: UserMenuProps) => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [troubleshootOpen, setTroubleshootOpen] = useState(false);

  const email = user?.email || "";
  const initials = email.slice(0, 2).toUpperCase();

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary/10 text-primary text-sm">
                {initials}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 bg-card border-border">
          <div className="px-2 py-1.5 text-sm font-medium">{email}</div>
          <DropdownMenuSeparator />
          
          <DropdownMenuItem onClick={() => navigate("/profile")} className="cursor-pointer">
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={() => navigate("/settings")} className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          <DropdownMenuItem onClick={onOpenChat} className="cursor-pointer">
            <MessageCircle className="mr-2 h-4 w-4" />
            <span>Help (Alpha AI)</span>
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={() => setFeedbackOpen(true)} className="cursor-pointer">
            <MessageSquare className="mr-2 h-4 w-4" />
            <span>Send Feedback</span>
          </DropdownMenuItem>
          
          <DropdownMenuItem onClick={() => setTroubleshootOpen(true)} className="cursor-pointer">
            <Bug className="mr-2 h-4 w-4" />
            <span>Troubleshoot</span>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-destructive focus:text-destructive">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Sign Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <FeedbackModal open={feedbackOpen} onOpenChange={setFeedbackOpen} />
      <TroubleshootModal open={troubleshootOpen} onOpenChange={setTroubleshootOpen} />
    </>
  );
};

export default UserMenu;
