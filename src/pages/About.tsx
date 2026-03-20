import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Users, Award, BookOpen } from "lucide-react";
import aboutImg from "@/assets/about-team.jpg";

const values = [
  { icon: Target, title: "Excellence", desc: "We strive for the highest standards in everything we do, from curriculum design to student support." },
  { icon: Eye, title: "Innovation", desc: "We leverage cutting-edge technology to deliver engaging and effective learning experiences." },
  { icon: Heart, title: "Accessibility", desc: "We believe quality education should be accessible to everyone, regardless of location or background." },
  { icon: Users, title: "Community", desc: "We foster a supportive learning community where students can collaborate and grow together." },
];

const team = [
  { name: "Dr. Adebola Williams", role: "Founder & Lead Tutor", speciality: "Financial Reporting & Audit" },
  { name: "Mrs. Ngozi Eze", role: "Head of Academics", speciality: "Taxation & Management Accounting" },
  { name: "Mr. Chukwuma Obi", role: "Senior Tutor", speciality: "Corporate Strategy & Governance" },
  { name: "Mrs. Funke Adeyemi", role: "Student Affairs", speciality: "Student Support & Career Guidance" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-cta-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground mb-4"
          >
            About Us
          </motion.h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            Learn more about our mission, vision, and the team behind ExcelTutors Online
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src={aboutImg} alt="Our team" className="rounded-2xl shadow-xl w-full object-cover max-h-[400px]" />
            </motion.div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                ExcelTutors Online was founded with a simple but powerful vision: to make professional exam preparation accessible to everyone, everywhere. We recognized that many aspiring professionals face barriers to quality education — geographic limitations, high costs, and inflexible schedules.
              </p>
              <p className="text-muted-foreground mb-4">
                Our platform brings together experienced tutors, comprehensive study materials, and a supportive community to help students pass their professional exams on their first attempt. With video lectures, live online classes, and interactive study groups, we create an immersive learning experience.
              </p>
              <p className="text-muted-foreground">
                Since our founding, we have helped thousands of students achieve their professional qualifications and advance their careers across Africa and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-section-alt">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-background p-8 rounded-2xl border border-border"
            >
              <div className="w-14 h-14 rounded-full bg-teal-light flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                To provide affordable, accessible, and high-quality online education that empowers aspiring professionals to excel in their exams and build successful careers.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-background p-8 rounded-2xl border border-border"
            >
              <div className="w-14 h-14 rounded-full bg-orange-light flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground">
                To become Africa's leading online professional education platform, recognized globally for producing qualified, competent, and ethical professionals.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-heading font-bold text-foreground mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl border border-border hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-teal-light flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-section-alt">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-heading font-bold text-foreground mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-6 rounded-xl border border-border text-center"
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-primary text-2xl">{t.name.charAt(0)}</span>
                </div>
                <h3 className="font-heading font-bold text-foreground">{t.name}</h3>
                <p className="text-sm text-primary font-medium">{t.role}</p>
                <p className="text-xs text-muted-foreground mt-1">{t.speciality}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
