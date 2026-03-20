import { Phone, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const marqueeItems = [
  { type: "phone" as const, href: "tel:+2341234567890", icon: Phone, text: "+234 123 456 7890" },
  { type: "phone" as const, href: "tel:+2349876543210", icon: Phone, text: "+234 987 654 3210" },
  { type: "link" as const, href: "/courses", icon: ArrowRight, text: "LET'S LEARN SOMETHING TODAY" },
  { type: "email" as const, href: "mailto:info@exceltutors.com", icon: Mail, text: "INFO@EXCELTUTORS.COM" },
  { type: "link" as const, href: "/faqs", icon: null, text: "FAQS" },
];

const MarqueeContent = () => (
  <>
    {marqueeItems.map((item, i) => (
      <span key={i} className="inline-flex items-center gap-1.5 mx-6 text-xs sm:text-sm whitespace-nowrap">
        {item.type === "link" ? (
          <Link to={item.href} className="flex items-center gap-1 font-medium hover:opacity-80 transition-opacity">
            {item.text} {item.icon && <item.icon className="w-3.5 h-3.5" />}
          </Link>
        ) : (
          <a href={item.href} className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
            {item.icon && <item.icon className="w-3.5 h-3.5" />}
            {item.text}
          </a>
        )}
        <span className="mx-4 opacity-40">•</span>
      </span>
    ))}
  </>
);

const TopBar = () => {
  return (
    <div className="bg-topbar text-sm py-2 overflow-hidden">
      <div className="flex animate-scroll-left" style={{ width: "max-content" }}>
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
};

export default TopBar;
