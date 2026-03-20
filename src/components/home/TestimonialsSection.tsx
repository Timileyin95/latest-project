import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Adebayo Johnson",
    role: "Alumni",
    text: "Beyond my expectations! The value for money is incredible. I don't have to travel anywhere for lectures. From the comfort of my home I receive quality instruction and the follow-up support is amazing.",
  },
  {
    name: "Funke Adeyemi, ACA",
    role: "Alumni",
    text: "I was struggling with Advanced Tax after several attempts. I joined the online community which gives access to live classes and discussion groups. The best part was scoring 70 in my exam! Special thanks to the taxation team.",
  },
  {
    name: "Samuel Okafor, ACA",
    role: "Alumni",
    text: "Joining ExcelTutors was one of the best decisions I have ever made. After years of struggling with professional exams, the structured approach and dedicated tutors helped me finally qualify as a Chartered Accountant.",
  },
  {
    name: "Grace Nnamdi",
    role: "Skills Level Student",
    text: "I used the video tutorials to prepare for my Business Management exam after previously failing it. The tutor did justice to the course and I achieved my highest ever score. Highly recommended!",
  },
  {
    name: "Chioma Eze, ACA",
    role: "Alumni",
    text: "I was looking for an online platform that offers live teaching, not just recorded videos. A friend recommended ExcelTutors and the tutors were incredibly helpful and always available to answer questions.",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const getVisible = () => {
    const items = [];
    for (let i = 0; i < 3; i++) {
      items.push(testimonials[(current + i) % testimonials.length]);
    }
    return items;
  };

  return (
    <section className="py-16 sm:py-20 bg-testimonial">
      <div className="container mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-primary mb-2"
        >
          Testimonials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-10 sm:mb-12"
        >
          What Our Students/Alumni Say
        </motion.h2>
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <AnimatePresence mode="wait">
              {getVisible().map((t, i) => (
                <motion.div
                  key={`${current}-${i}`}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-background p-6 sm:p-8 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow"
                >
                  <Quote className="w-8 h-8 text-primary/30 mb-4" />
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-heading font-bold text-primary text-base sm:text-lg">
                        {t.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-foreground">{t.name}</h4>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-3 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
