import { useState } from "react";
import { ArrowRight, Video, Award, Monitor, Play, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImg from "@/assets/hero-student.png";
import VideoDemoModal from "@/components/VideoDemoModal";

const HeroSection = () => {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <>
    <VideoDemoModal open={showDemo} onOpenChange={setShowDemo} />
    <section className="bg-hero overflow-hidden relative">
      {/* Subtle animated background elements */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-20 h-20 rounded-full bg-primary/5 blur-xl hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-40 right-20 w-32 h-32 rounded-full bg-secondary/5 blur-xl hidden lg:block"
      />

      <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-badge px-4 py-1.5 rounded-full text-sm font-medium mb-5"
            >
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-primary"
              />
              Better Learning Platform
            </motion.span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-heading font-extrabold leading-[1.1] text-foreground mb-5">
              Do you want to pass your Professional exams at{" "}
              <span className="text-gradient-primary">1st attempt?</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Join our community of aspiring qualified professionals and learn how to ace your exams with expert guidance!
            </p>

            {/* Quick stats inline */}
            <div className="flex items-center gap-6 mb-8">
              {[
                { value: "5K+", label: "Students" },
                { value: "15+", label: "Courses" },
                { value: "98%", label: "Pass Rate" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="font-heading font-extrabold text-xl sm:text-2xl text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                >
                  Find Courses <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <button
                  onClick={() => setShowDemo(true)}
                  className="inline-flex items-center gap-2 border border-border bg-card text-foreground px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base hover:border-primary hover:text-primary transition-all"
                >
                  <Play className="w-4 h-4" /> Watch Demo
                </button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            {/* 3D perspective container */}
            <div className="relative" style={{ perspective: "1000px" }}>
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="hero-circle absolute inset-0 w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[440px] lg:h-[440px] rounded-full mx-auto"
                style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
              />
              <motion.img
                src={heroImg}
                alt="Student learning online"
                className="relative z-10 w-[240px] sm:w-[320px] lg:w-[400px] object-contain drop-shadow-2xl"
                loading="eager"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute top-4 -right-2 sm:top-8 sm:right-0 bg-card border border-border rounded-xl p-2.5 sm:p-3 shadow-lg z-20"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">98% Pass</p>
                    <p className="text-[10px] text-muted-foreground">Success Rate</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, type: "spring" }}
                className="absolute bottom-8 -left-2 sm:bottom-12 sm:left-0 bg-card border border-border rounded-xl p-2.5 sm:p-3 shadow-lg z-20"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Award className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">Certified</p>
                    <p className="text-[10px] text-muted-foreground">Expert Tutors</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Trust badges */}
        <div className="mt-14 sm:mt-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-xl sm:text-2xl md:text-3xl font-heading font-bold mb-8 sm:mb-10"
          >
            Trusted by the world's best{" "}
            <span className="text-gradient-primary">Company Achievements</span>
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {[
              { icon: Video, title: "Video Lectures", desc: "And live online classes" },
              { icon: Award, title: "Certified Tutors", desc: "One-on-one style of teaching" },
              { icon: Monitor, title: "Access on Any Device", desc: "Phone, laptop, tablet etc." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -5, boxShadow: "0 12px 40px -12px hsl(var(--primary) / 0.15)" }}
                className="flex items-center gap-4 bg-background p-5 sm:p-6 rounded-xl shadow-sm border border-border transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-teal-light flex items-center justify-center shrink-0"
                >
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </motion.div>
                <div>
                  <h3 className="font-heading font-bold text-foreground text-sm sm:text-base">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default HeroSection;
