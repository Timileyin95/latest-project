import { Link } from "react-router-dom";
import { BookOpen, Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-footer">
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-lg text-primary-foreground">ExcelTutors</span>
            </Link>
            <p className="text-sm leading-relaxed opacity-70">
              Your trusted online learning platform for professional exam preparation. Learn from expert tutors and achieve your career goals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "Browse Courses", href: "/courses" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "FAQs", href: "/faqs" },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition-all">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4">Programs</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Professional Level", href: "/courses?cat=Professional" },
                { label: "Skills Level", href: "/courses?cat=Skills" },
                { label: "Foundation Level", href: "/courses?cat=Foundation" },
                { label: "ACCA Courses", href: "/courses?cat=ACCA" },
                { label: "Free Resources", href: "/courses?cat=Free" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-sm opacity-70 hover:opacity-100 hover:text-primary transition-all">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm opacity-70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm opacity-70">
                <Phone className="w-4 h-4 shrink-0" />
                <a href="tel:+2341234567890" className="hover:text-primary transition-colors">+234 123 456 7890</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm opacity-70">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:info@exceltutors.com" className="hover:text-primary transition-colors">info@exceltutors.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-muted-foreground/20 mt-10 sm:mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-50">© 2025 ExcelTutors Online. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/about" className="text-xs opacity-50 hover:opacity-100 transition-opacity">Privacy Policy</Link>
            <Link to="/about" className="text-xs opacity-50 hover:opacity-100 transition-opacity">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
