import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import platformImg from "@/assets/platform-mockup.png";

const CTASection = () => {
  return (
    <>
      {/* CTA Banner */}
      <section className="py-16 sm:py-20 bg-cta-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4"
          >
            Ready to Become a Chartered Professional?
          </motion.h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-sm sm:text-base">
            Our professional qualification is recognized worldwide. We have built strong relationships with multinational organizations, accounting bodies, educational institutes, and governments globally.
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Sign Up for Free Now <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* App Download */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Prepare for your exams easily, anytime and anywhere with just one app.
              </h2>
              <p className="text-muted-foreground mb-8 text-sm sm:text-base">
                ExcelTutors App is now available on Google Play Store and Apple Store. Access your courses on the go!
              </p>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Download Now <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex justify-center"
            >
              <img
                src={platformImg}
                alt="ExcelTutors platform on multiple devices"
                className="w-full max-w-md rounded-xl"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CTASection;
