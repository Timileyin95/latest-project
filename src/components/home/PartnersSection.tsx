import { motion } from "framer-motion";
import { Building2, Award, Newspaper, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const partners = ["PwC", "Deloitte", "KPMG", "EY", "Grant Thornton", "BDO"];

const newsItems = [
  { title: "ExcelTutors Launches Revolutionary Digital Platform for Aspiring Professionals", source: "Business Daily" },
  { title: "ExcelTutors Unveils AI-Powered Learning Platform for Students", source: "National Times" },
  { title: "ExcelTutors Expands Access for Women and Aspiring Professionals", source: "Finance Weekly" },
  { title: "ExcelTutors Redefining the Future of Professional Education in Africa", source: "Education Today" },
];

const PartnersSection = () => {
  return (
    <>
      {/* Alumni employers */}
      <section className="py-12 sm:py-16 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-2xl sm:text-3xl font-heading font-bold text-foreground mb-8 sm:mb-10"
          >
            Where Our Alumni Work
          </motion.h2>
          <div className="overflow-hidden">
            <div className="flex animate-scroll-left gap-8 sm:gap-16 w-max">
              {[...partners, ...partners, ...partners].map((p, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-4 bg-muted rounded-lg shrink-0"
                >
                  <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  <span className="font-heading font-bold text-foreground whitespace-nowrap text-sm sm:text-base">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-12 sm:py-16 bg-section-alt">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-2xl sm:text-3xl font-heading font-bold text-foreground mb-8 sm:mb-10"
          >
            Our Recognition / Partners
          </motion.h2>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            {["Institute of Chartered Accountants", "Professional Accountants Board", "ACCA Global"].map((p, i) => (
              <motion.div
                key={p}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -3 }}
                className="flex items-center gap-3 bg-background px-4 sm:px-6 py-3 sm:py-4 rounded-xl border border-border"
              >
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                <span className="font-heading font-semibold text-foreground text-sm sm:text-base">{p}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured in the News */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-2xl sm:text-3xl font-heading font-bold text-foreground mb-8 sm:mb-10"
          >
            Featured in the News
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {newsItems.map((n, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -2 }}
              >
                <Link
                  to="/about"
                  className="flex items-start gap-3 p-4 sm:p-5 rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all group"
                >
                  <Newspaper className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p className="font-semibold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors flex-1">
                    {n.source}: {n.title}
                  </p>
                  <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PartnersSection;
