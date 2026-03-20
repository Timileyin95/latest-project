import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, User, BookOpen, ChevronDown, ChevronUp, LogOut } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "BROWSE COURSES", href: "/courses" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
  {
    label: "PROGRAMS", href: "#",
    children: [
      { label: "Professional Level", href: "/courses?cat=Professional" },
      { label: "Skills Level", href: "/courses?cat=Skills" },
      { label: "Foundation Level", href: "/courses?cat=Foundation" },
    ],
  },
  {
    label: "RESULTS", href: "#",
    children: [
      { label: "2024 Results", href: "/about" },
      { label: "2023 Results", href: "/about" },
    ],
  },
  {
    label: "FREE RESOURCES", href: "#",
    children: [
      { label: "Study Guides", href: "/courses?cat=Free" },
      { label: "Past Questions", href: "/courses?cat=Free" },
      { label: "Video Tutorials", href: "/courses?cat=Free" },
    ],
  },
  { label: "FAQs", href: "/faqs" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const location = useLocation();
  const { itemCount } = useCart();
  const { user, profile, signOut } = useAuth();

  const toggleMobileDropdown = (label: string) => {
    setExpandedMobile((prev) => (prev === label ? null : label));
  };

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="flex items-center gap-2">
          <motion.div whileHover={{ rotate: 5, scale: 1.05 }} className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary-foreground" />
          </motion.div>
          <div className="leading-tight">
            <span className="font-heading font-bold text-lg text-foreground">ExcelTutors</span>
            <span className="block text-xs text-muted-foreground">Online Academy</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-0.5">
          {navItems.map((item) =>
            item.children ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger className="flex items-center gap-0.5 px-3 py-2 text-xs font-semibold tracking-wide text-foreground hover:text-primary transition-colors outline-none">
                  {item.label} <ChevronDown className="w-3 h-3" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="min-w-[180px]">
                  {item.children.map((child) => (
                    <DropdownMenuItem key={child.label} asChild>
                      <Link to={child.href} className="cursor-pointer">{child.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link key={item.label} to={item.href} className={`px-3 py-2 text-xs font-semibold tracking-wide transition-colors relative ${location.pathname === item.href ? "text-primary" : "text-foreground hover:text-primary"}`}>
                {item.label}
                {location.pathname === item.href && (
                  <motion.div layoutId="nav-underline" className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            )
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link to="/cart" className="p-2 text-foreground hover:text-primary transition-colors relative">
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 min-w-[18px] text-[10px] font-bold bg-secondary text-secondary-foreground rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-foreground hover:text-primary transition-colors outline-none">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">{(profile?.full_name || "U").charAt(0).toUpperCase()}</span>
                </div>
                <span className="max-w-[80px] truncate">{profile?.full_name || "Account"}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[160px]">
                <DropdownMenuItem asChild>
                  <Link to="/dashboard" className="cursor-pointer gap-2"><User className="w-4 h-4" /> Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => signOut()} className="cursor-pointer gap-2 text-destructive">
                  <LogOut className="w-4 h-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link to="/login" className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-foreground hover:text-primary transition-colors">
                <User className="w-4 h-4" /> LOGIN
              </Link>
              <Link to="/signup" className="hidden sm:block px-4 py-2 text-xs font-semibold bg-secondary text-secondary-foreground rounded-md hover:opacity-90 transition-opacity">
                SIGNUP
              </Link>
            </>
          )}

          <button className="lg:hidden p-2 text-foreground" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="lg:hidden border-t border-border bg-background overflow-hidden">
            <div className="px-4 pb-4 pt-2">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-border/50 last:border-0">
                  {item.children ? (
                    <>
                      <button onClick={() => toggleMobileDropdown(item.label)} className="w-full flex items-center justify-between py-3 text-sm font-semibold text-foreground hover:text-primary transition-colors">
                        {item.label}
                        {expandedMobile === item.label ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                      </button>
                      <AnimatePresence>
                        {expandedMobile === item.label && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                            <div className="pl-4 pb-2 space-y-1">
                              {item.children.map((child) => (
                                <Link key={child.label} to={child.href} className="block py-2 px-3 text-sm text-muted-foreground hover:text-primary hover:bg-accent rounded-md transition-all" onClick={() => setMobileOpen(false)}>
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link to={item.href} className={`block py-3 text-sm font-semibold transition-colors ${location.pathname === item.href ? "text-primary" : "text-foreground hover:text-primary"}`} onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="flex gap-2 mt-4">
                {user ? (
                  <>
                    <Link to="/dashboard" className="flex-1 text-center py-2.5 text-sm font-semibold border border-border rounded-md text-foreground hover:border-primary hover:text-primary transition-all" onClick={() => setMobileOpen(false)}>
                      DASHBOARD
                    </Link>
                    <button onClick={() => { signOut(); setMobileOpen(false); }} className="flex-1 text-center py-2.5 text-sm font-semibold bg-destructive/10 text-destructive rounded-md hover:bg-destructive/20 transition-all">
                      LOGOUT
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="flex-1 text-center py-2.5 text-sm font-semibold border border-border rounded-md text-foreground hover:border-primary hover:text-primary transition-all" onClick={() => setMobileOpen(false)}>
                      LOGIN
                    </Link>
                    <Link to="/signup" className="flex-1 text-center py-2.5 text-sm font-semibold bg-secondary text-secondary-foreground rounded-md hover:opacity-90 transition-opacity" onClick={() => setMobileOpen(false)}>
                      SIGNUP
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
