import { Shield, Clock, DollarSign, Users } from "lucide-react";
import { motion } from "framer-motion";
import aboutImg from "@/assets/about-team.jpg";

const benefits = [
  { icon: Users, title: "Quality Tutors", desc: "Find experienced and dedicated teachers and instructors" },
  { icon: Shield, title: "Safe Environment", desc: "We carefully check and confirm each tutor's profile" },
  { icon: Clock, title: "Learn Anytime", desc: "Take online lessons at your perfect time and place" },
  { icon: DollarSign, title: "Affordable Prices", desc: "Choose an interesting class that fits your budget" },
];

const PlatformBenefitsSection = () => {
  return (
    <section className="py-16 sm:py-20 bg-section-alt">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
        >
          Our Innovative Online Learning Platform Can Help You{" "}
          <span className="text-primary">Achieve Your Goals</span>
        </motion.h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10 sm:mb-14 text-sm sm:text-base">
          Attend classes anywhere, anytime, all in a single platform focusing on a variety of knowledge, skills and interests
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src={aboutImg}
              alt="Students learning together"
              className="rounded-2xl shadow-xl w-full object-cover max-h-[400px]"
              loading="lazy"
            />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, boxShadow: "0 8px 25px -8px hsl(var(--primary) / 0.15)" }}
                className="bg-background p-5 sm:p-6 rounded-xl border border-border transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-teal-light flex items-center justify-center mb-4">
                  <b.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-1">{b.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformBenefitsSection;
