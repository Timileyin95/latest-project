import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { LogIn, UserPlus, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

interface AuthPromptModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AuthPromptModal = ({ open, onOpenChange }: AuthPromptModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-2xl border-border bg-card">
        <DialogHeader className="text-center items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.1 }}
            className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-2"
          >
            <ShieldCheck className="w-8 h-8 text-primary" />
          </motion.div>
          <DialogTitle className="font-heading text-xl">Login Required</DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            You need to be logged in to proceed with payment. Please log in or create an account.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 mt-4">
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
            <Link to="/login" className="block">
              <Button className="w-full gap-2 h-12 rounded-xl text-base">
                <LogIn className="w-5 h-5" /> Log In to Continue
              </Button>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
            <Link to="/signup" className="block">
              <Button variant="outline" className="w-full gap-2 h-12 rounded-xl text-base border-primary/30 text-primary hover:bg-primary/5">
                <UserPlus className="w-5 h-5" /> Create an Account
              </Button>
            </Link>
          </motion.div>
        </div>

        <p className="text-[11px] text-muted-foreground text-center mt-2">
          Your cart items will be saved while you log in
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default AuthPromptModal;
