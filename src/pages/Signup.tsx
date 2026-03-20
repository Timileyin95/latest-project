import Layout from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { UserPlus, Mail, Lock, User, Eye, EyeOff, Sparkles, TrendingUp, Shield } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import authStudentImg from "@/assets/auth-student.png";
import authSuccessImg from "@/assets/auth-success.png";

const slideImages = [authSuccessImg, authStudentImg];

const benefits = [
  { icon: Sparkles, title: "Expert-Led Courses", desc: "Learn from certified professionals" },
  { icon: TrendingUp, title: "Track Progress", desc: "Monitor your learning journey" },
  { icon: Shield, title: "Verified Certificates", desc: "Industry-recognized credentials" },
];

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { signUp, user } = useAuth();

  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast({ title: "Error", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    if (password.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters.", variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await signUp(email, password, name);
    if (error) {
      toast({ title: "Signup Failed", description: error.message, variant: "destructive" });
      setLoading(false);
      return;
    }
    toast({ title: "Account Created!", description: "Welcome to ExcelTutors! Check your email to verify your account." });
    navigate("/dashboard");
    setLoading(false);
  };

  const passwordStrength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColors = ["", "bg-destructive", "bg-secondary", "bg-primary"];
  const strengthLabels = ["", "Weak", "Good", "Strong"];

  return (
    <Layout>
      <section className="min-h-[calc(100vh-140px)] bg-background flex items-center">
        <div className="container mx-auto px-4 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 max-w-5xl mx-auto rounded-2xl overflow-hidden border border-border shadow-xl">
            {/* Left: Image Panel */}
            <div className="relative bg-cta-gradient p-8 sm:p-12 flex flex-col justify-center min-h-[220px] lg:min-h-[620px] overflow-hidden order-2 lg:order-1">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute top-10 right-10 w-40 h-40 rounded-full border-2 border-primary-foreground/10" />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute bottom-10 left-10 w-32 h-32 rounded-full border-2 border-primary-foreground/10" />
              <div className="relative z-10 flex justify-center mb-6 lg:mb-8">
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-64 lg:h-64">
                  <AnimatePresence mode="wait">
                    <motion.img key={currentSlide} src={slideImages[currentSlide]} alt="Students celebrating" initial={{ opacity: 0, y: 40, rotateY: 90 }} animate={{ opacity: 1, y: 0, rotateY: 0 }} exit={{ opacity: 0, y: -40, rotateY: -90 }} transition={{ duration: 0.6 }} className="w-full h-full object-contain" loading="eager" />
                  </AnimatePresence>
                </div>
              </div>
              <div className="flex justify-center gap-2 mb-6 relative z-10">
                {slideImages.map((_, i) => (
                  <button key={i} onClick={() => setCurrentSlide(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === currentSlide ? "bg-primary-foreground w-8" : "bg-primary-foreground/40"}`} />
                ))}
              </div>
              <div className="relative z-10 space-y-4">
                {benefits.map((b, i) => (
                  <motion.div key={b.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.15 }} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-foreground/15 flex items-center justify-center shrink-0">
                      <b.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-primary-foreground font-semibold text-sm">{b.title}</p>
                      <p className="text-primary-foreground/70 text-xs">{b.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Form Panel */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="bg-card p-6 sm:p-10 lg:p-12 flex flex-col justify-center order-1 lg:order-2">
              <div className="mb-6">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, delay: 0.2 }} className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4">
                  <UserPlus className="w-7 h-7 text-secondary" />
                </motion.div>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">Create Account</h1>
                <p className="text-muted-foreground text-sm mt-1">Join thousands of students excelling in their careers</p>
              </div>
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} className="pl-11 h-12 rounded-xl" />
                  </div>
                </div>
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
                    <Input type={showPassword ? "text" : "password"} placeholder="Min. 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-11 pr-11 h-12 rounded-xl" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {password.length > 0 && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 flex gap-1">
                        {[1, 2, 3].map((level) => (
                          <div key={level} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${passwordStrength >= level ? strengthColors[passwordStrength] : "bg-muted"}`} />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{strengthLabels[passwordStrength]}</span>
                    </div>
                  )}
                </div>
                <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                  <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold" size="lg" disabled={loading}>
                    {loading ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full inline-block" /> : <>Create Account</>}
                  </Button>
                </motion.div>
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/login" className="text-primary hover:underline font-semibold">Log In</Link>
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Signup;
