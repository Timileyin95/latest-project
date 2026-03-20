import Layout from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { LogIn, Mail, Lock, Eye, EyeOff, BookOpen, Users, Award } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import authStudentImg from "@/assets/auth-student.png";
import authSuccessImg from "@/assets/auth-success.png";

const slideImages = [authStudentImg, authSuccessImg];

const features = [
  { icon: BookOpen, text: "Access 15+ professional courses" },
  { icon: Users, text: "Join 5,000+ successful students" },
  { icon: Award, text: "Get certified by industry experts" },
];

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { signIn, user } = useAuth();

  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: "Error", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await signIn(email, password);
    if (error) {
      toast({ title: "Login Failed", description: error.message, variant: "destructive" });
      setLoading(false);
      return;
    }
    toast({ title: "Welcome back!", description: "You've logged in successfully." });
    navigate("/dashboard");
    setLoading(false);
  };

  return (
    <Layout>
      <section className="min-h-[calc(100vh-140px)] bg-background flex items-center">
        <div className="container mx-auto px-4 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 max-w-5xl mx-auto rounded-2xl overflow-hidden border border-border shadow-xl">
            {/* Left: Image Panel */}
            <div className="relative bg-cta-gradient p-8 sm:p-12 flex flex-col justify-center min-h-[200px] lg:min-h-[560px] overflow-hidden">
              <motion.div animate={{ rotate: 360, scale: [1, 1.1, 1] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary-foreground/5" />
              <motion.div animate={{ rotate: -360, scale: [1, 1.2, 1] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-primary-foreground/5" />
              <div className="relative z-10 flex justify-center mb-6 lg:mb-8">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-72 lg:h-72">
                  <AnimatePresence mode="wait">
                    <motion.img key={currentSlide} src={slideImages[currentSlide]} alt="Student learning" initial={{ opacity: 0, x: 60, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: -60, scale: 0.9 }} transition={{ duration: 0.5 }} className="w-full h-full object-contain" loading="eager" />
                  </AnimatePresence>
                </div>
              </div>
              <div className="flex justify-center gap-2 mb-6 relative z-10">
                {slideImages.map((_, i) => (
                  <button key={i} onClick={() => setCurrentSlide(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === currentSlide ? "bg-primary-foreground w-8" : "bg-primary-foreground/40"}`} />
                ))}
              </div>
              <div className="relative z-10 space-y-3">
                {features.map((feature, i) => (
                  <motion.div key={feature.text} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.15 }} className="flex items-center gap-3 text-primary-foreground/90 text-sm">
                    <div className="w-8 h-8 rounded-full bg-primary-foreground/15 flex items-center justify-center shrink-0">
                      <feature.icon className="w-4 h-4" />
                    </div>
                    {feature.text}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Form Panel */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="bg-card p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, delay: 0.2 }} className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <LogIn className="w-7 h-7 text-primary" />
                </motion.div>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">Welcome Back</h1>
                <p className="text-muted-foreground text-sm mt-1">Log in to continue your learning journey</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-11 h-12 rounded-xl" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-11 pr-11 h-12 rounded-xl" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                  <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold" size="lg" disabled={loading}>
                    {loading ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full inline-block" /> : <>Log In</>}
                  </Button>
                </motion.div>
                <p className="text-center text-sm text-muted-foreground">
                  Don't have an account?{" "}
                  <Link to="/signup" className="text-primary hover:underline font-semibold">Sign Up</Link>
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Login;
