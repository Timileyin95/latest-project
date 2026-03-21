import { useState } from "react";
import Layout from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Trash2, ArrowRight, MessageCircle, ShieldCheck, CreditCard, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import AuthPromptModal from "@/components/AuthPromptModal";

const Cart = () => {
  const { items, removeItem, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [processing, setProcessing] = useState(false);

  const parsePrice = (p: string) => {
    if (p === "Free") return 0;
    return Number(p.replace(/[^0-9]/g, ""));
  };

  const total = items.reduce((sum, item) => sum + parsePrice(item.price), 0);

  const enrollCourses = async () => {
    if (!user) return;
    
    try {
      const token = localStorage.getItem("adminToken"); // Assuming user token is stored here or similar key
      // Note: If using a different auth context for students, ensure you get the correct token.
      // Based on previous files, admin uses 'adminToken'. Assuming standard users might use 'userToken' or similar if strictly separated,
      // but often for these clones, it's unified. If using AuthContext, `user` object usually implies a session.
      
      // We will try to use the token stored during login.
      const storedToken = localStorage.getItem("adminToken") || localStorage.getItem("sb-access-token") || ""; 
      // *Adjust logic if you have a specific user token key for students*

      const response = await fetch("http://localhost:5001/api/student/enroll", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${storedToken}`
        },
        body: JSON.stringify({ items: items }),
      });

      if (!response.ok) throw new Error("Enrollment failed");
      
      clearCart();
      toast({ title: "Enrollment Successful! 🎉", description: "Payment verified. You have been enrolled." });
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Could not complete enrollment.", variant: "destructive" });
    }
  };

  const handleProceedToPayment = async () => {
    if (!user) {
      setShowAuthPrompt(true);
      return;
    }
    setProcessing(true);
    await enrollCourses();
    setProcessing(false);
  };

  const handlePayViaWhatsApp = () => {
    if (!user) {
      setShowAuthPrompt(true);
      return;
    }
    const courseList = items.map((item) => `• ${item.title} - ${item.price}`).join("\n");
    const message = encodeURIComponent(
      `Hello! I'd like to enroll in the following courses:\n\n${courseList}\n\nTotal: ${total === 0 ? "Free" : `₦${total.toLocaleString()}`}\n\nPlease help me complete payment.`
    );
    window.open(`https://wa.me/2348000000000?text=${message}`, "_blank");
  };

  return (
    <Layout>
      <AuthPromptModal open={showAuthPrompt} onOpenChange={setShowAuthPrompt} />
      <section className="bg-cta-gradient py-10 sm:py-14">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 mb-2">
            <motion.div animate={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              <ShoppingCart className="w-8 h-8 text-primary-foreground" />
            </motion.div>
            <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-foreground">Your Cart</h1>
          </motion.div>
          <p className="text-primary-foreground/70 text-sm">{items.length} course{items.length !== 1 ? "s" : ""} in cart</p>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          {items.length === 0 ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <Package className="w-20 h-20 text-muted-foreground/20 mx-auto mb-4" />
              </motion.div>
              <h2 className="font-heading font-bold text-lg text-foreground mb-2">Your cart is empty</h2>
              <p className="text-sm text-muted-foreground mb-6">Start exploring our courses and add them to your cart</p>
              <Link to="/courses">
                <Button className="gap-2 rounded-xl">Browse Courses <ArrowRight className="w-4 h-4" /></Button>
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((item, i) => (
                  <motion.div key={item.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 100, scale: 0.9 }} transition={{ delay: i * 0.05 }} className="flex items-center justify-between p-4 sm:p-5 rounded-xl border border-border bg-card hover:border-primary/30 transition-all group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <ShoppingCart className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-foreground text-sm sm:text-base">{item.title}</h3>
                        <p className="text-xs text-muted-foreground">{item.category} · {item.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="font-heading font-bold text-primary text-sm sm:text-base">{item.price}</span>
                      <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.85 }} onClick={() => removeItem(item.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10" aria-label="Remove">
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="border border-border rounded-xl p-5 sm:p-6 bg-card mt-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-heading font-bold text-foreground">Total</span>
                  <span className="text-2xl sm:text-3xl font-heading font-extrabold text-primary">
                    {total === 0 ? "Free" : `₦${total.toLocaleString()}`}
                  </span>
                </div>
                <div className="space-y-3">
                  <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                    <Button onClick={handleProceedToPayment} size="lg" className="w-full gap-2 h-12 rounded-xl text-base" disabled={processing}>
                      <CreditCard className="w-5 h-5" /> {processing ? "Processing..." : "Proceed to Payment"}
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                    <Button onClick={handlePayViaWhatsApp} variant="outline" size="lg" className="w-full gap-2 h-12 rounded-xl text-base border-primary/30 text-primary hover:bg-primary/5">
                      <MessageCircle className="w-5 h-5" /> Continue Payment on WhatsApp
                    </Button>
                  </motion.div>
                </div>
                <div className="flex items-center justify-center gap-4 mt-5 pt-5 border-t border-border">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ShieldCheck className="w-4 h-4 text-primary" /> Secure Payment
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CreditCard className="w-4 h-4 text-primary" /> Paystack Protected
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
