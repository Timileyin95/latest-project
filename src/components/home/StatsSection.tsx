import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Enrollments Per Year", value: 5000 },
  { label: "Alumni", value: 2000 },
  { label: "Courses", value: 80 },
  { label: "Subscribers", value: 15000 },
];

function useCountUp(target: number, duration = 2000, inView: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, inView]);
  return count;
}

const StatItem = ({ label, value, inView }: { label: string; value: number; inView: boolean }) => {
  const count = useCountUp(value, 2000, inView);
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="text-center p-4"
    >
      <p className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-stat-number mb-2">
        {count.toLocaleString()}+
      </p>
      <p className="text-xs sm:text-sm text-muted-foreground font-medium">{label}</p>
    </motion.div>
  );
};

const StatsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-section-alt" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-10 sm:mb-12"
        >
          Our Numbers
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8"
        >
          {stats.map((s) => (
            <StatItem key={s.label} {...s} inView={inView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
