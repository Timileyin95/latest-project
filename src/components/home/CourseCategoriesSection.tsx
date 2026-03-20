import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  { name: "Professional Premium", count: 15, color: "bg-primary" },
  { name: "Professional Standard", count: 15, color: "bg-secondary" },
  { name: "Skills Premium", count: 12, color: "bg-primary" },
  { name: "Skills Basic", count: 12, color: "bg-secondary" },
  { name: "ACCA Courses", count: 12, color: "bg-primary" },
  { name: "Foundation Level", count: 15, color: "bg-secondary" },
  { name: "Tax Courses", count: 1, color: "bg-primary" },
  { name: "Free Courses", count: 7, color: "bg-secondary" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" as const } },
};

const CourseCategoriesSection = () => {
  return (
    <section className="py-16 sm:py-20 bg-background" id="courses">
      <div className="container mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-primary mb-2"
        >
          Our Courses Quick View
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-10 sm:mb-12"
        >
          Categories You Want to Learn
        </motion.h2>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {categories.map((cat) => (
            <motion.div key={cat.name} variants={item}>
              <Link
                to="/courses"
                className="block p-4 sm:p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:border-primary/30 transition-all group"
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${cat.color} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform`}>
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{cat.count} Courses</p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CourseCategoriesSection;
