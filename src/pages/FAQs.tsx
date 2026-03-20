import Layout from "@/components/Layout";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "What is ExcelTutors Online?",
    a: "ExcelTutors Online is a leading online education platform that helps aspiring professionals prepare for and pass their chartered accountancy and professional certification exams through video lectures, live classes, and comprehensive study materials.",
  },
  {
    q: "What is the minimum requirement?",
    a: "Every graduate is qualified to take the professional examinations regardless of class of degree. We welcome students from all academic backgrounds.",
  },
  {
    q: "How many levels are involved?",
    a: "The qualifying professional examination consists of three levels: Foundation, Skills, and Professional. Each level builds upon the previous one to ensure comprehensive learning.",
  },
  {
    q: "How does it work?",
    a: "ExcelTutors uses a combination of recorded video lectures and live online classes. You can watch video lectures covering all topic areas at your pace, while live online classes are held on weekends. All classes are recorded and available for replay. You also get access to detailed lesson notes and discussion groups.",
  },
  {
    q: "Is there a discussion forum?",
    a: "Yes, we have active discussion groups that serve as forums for students and tutors. Important information and study tips are also shared regularly in these groups.",
  },
  {
    q: "What study materials do I get?",
    a: "You receive comprehensive study packs, our own detailed lesson notes, past questions with solutions, and additional supplementary materials to support your preparation.",
  },
  {
    q: "When do classes hold?",
    a: "Live classes are held on Saturdays and Sundays from 8am to 6pm. However, recorded lectures are available 24/7 so you can study at your convenience.",
  },
  {
    q: "Can I access on mobile?",
    a: "Yes! Our platform is accessible on all devices — mobile phones, laptops, desktops, and tablets. You can also download videos to watch offline without using data.",
  },
  {
    q: "Do I need internet to watch videos?",
    a: "You can download the videos to your device and watch them offline without incurring additional data costs. This makes it easy to study anywhere.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept bank transfers, card payments, and various mobile payment options. Contact our support team for specific payment instructions.",
  },
];

const FAQs = () => {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-cta-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground"
          >
            Frequently Asked Questions
          </motion.h1>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-xl border border-border hover:shadow-md transition-shadow"
              >
                <h3 className="font-heading font-bold text-primary text-lg mb-3">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQs;
