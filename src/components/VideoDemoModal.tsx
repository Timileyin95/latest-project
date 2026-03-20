import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";

interface VideoDemoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VideoDemoModal = ({ open, onOpenChange }: VideoDemoModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl p-0 overflow-hidden rounded-2xl border-border bg-card">
        <DialogHeader className="p-4 pb-0">
          <DialogTitle className="flex items-center gap-2 font-heading text-lg">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Play className="w-4 h-4 text-primary" />
            </div>
            Watch How ExcelTutors Works
          </DialogTitle>
        </DialogHeader>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="p-4"
        >
          <div className="relative w-full rounded-xl overflow-hidden bg-muted aspect-video">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="ExcelTutors Demo Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              loading="lazy"
            />
          </div>
          <p className="text-xs text-muted-foreground mt-3 text-center">
            See how our platform helps students pass their professional exams at first attempt
          </p>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoDemoModal;
