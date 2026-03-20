import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Link, useSearchParams } from "react-router-dom";
import { BookOpen, Clock, Users, Star, Search, ShoppingCart, ArrowUpDown } from "lucide-react";
import { getCourseImage } from "@/data/courseImages";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useState, useEffect, useMemo } from "react";
import { allCourses, categories } from "@/data/courses";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Slider } from "@/components/ui/slider";
import { supabase } from "@/integrations/supabase/client";

const parsePrice = (p: string) => {
  if (p === "Free") return 0;
  return Number(p.replace(/[^0-9]/g, ""));
};

const maxPrice = Math.max(...allCourses.map((c) => parsePrice(c.price)));

const sortOptions = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "popular", label: "Most Popular" },
];

const BrowseCourses = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState([0, maxPrice]);
  const [studentCounts, setStudentCounts] = useState<Record<number, number>>({});
  const { addItem, isInCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    const cat = searchParams.get("cat");
    if (cat && categories.includes(cat)) setCategory(cat);
  }, [searchParams]);

  // Fetch live student counts from DB
  useEffect(() => {
    const fetchCounts = async () => {
      const { data } = await supabase.from("courses").select("id, students");
      if (data) {
        const map: Record<number, number> = {};
        data.forEach(c => { map[c.id] = c.students; });
        setStudentCounts(map);
      }
    };
    fetchCounts();
  }, []);

  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  const filtered = useMemo(() => {
    let results = allCourses.filter((c) => {
      const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || c.category === category;
      const matchLevel = level === "All" || c.level === level;
      const price = parsePrice(c.price);
      const matchPrice = price >= priceRange[0] && price <= priceRange[1];
      return matchSearch && matchCategory && matchLevel && matchPrice;
    });

    switch (sortBy) {
      case "price-asc": results = [...results].sort((a, b) => parsePrice(a.price) - parsePrice(b.price)); break;
      case "price-desc": results = [...results].sort((a, b) => parsePrice(b.price) - parsePrice(a.price)); break;
      case "rating": results = [...results].sort((a, b) => b.rating - a.rating); break;
      case "popular": results = [...results].sort((a, b) => (studentCounts[b.id] || b.students) - (studentCounts[a.id] || a.students)); break;
    }
    return results;
  }, [search, category, level, sortBy, priceRange, studentCounts]);

  const handleAddToCart = (course: typeof allCourses[0]) => {
    addItem({ id: course.id, title: course.title, price: course.price, category: course.category, duration: course.duration });
    toast({ title: "Added to Cart!", description: `${course.title} has been added.` });
  };

  return (
    <Layout>
      <section className="bg-cta-gradient py-16 sm:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground mb-4">
            Browse Courses
          </motion.h1>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-sm sm:text-base">
            Explore our comprehensive catalog of professional courses designed to help you excel
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4 mb-8 sm:mb-10">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search courses..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
              </div>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="Category" /></SelectTrigger>
                <SelectContent>{categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
              </Select>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger className="w-full sm:w-44"><SelectValue placeholder="Level" /></SelectTrigger>
                <SelectContent>{levels.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-48"><ArrowUpDown className="w-3.5 h-3.5 mr-1.5" /><SelectValue placeholder="Sort by" /></SelectTrigger>
                <SelectContent>{sortOptions.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-muted-foreground whitespace-nowrap">Price: ₦{priceRange[0].toLocaleString()} — ₦{priceRange[1].toLocaleString()}</span>
              <Slider min={0} max={maxPrice} step={5000} value={priceRange} onValueChange={setPriceRange} className="flex-1 max-w-xs" />
            </div>
          </div>

          <p className="text-xs text-muted-foreground mb-4">{filtered.length} course{filtered.length !== 1 ? "s" : ""} found</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filtered.map((course, i) => {
              const inCart = isInCart(course.id);
              const liveStudents = studentCounts[course.id] ?? course.students;
              return (
                <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: Math.min(i * 0.05, 0.3) }} whileHover={{ y: -4 }} className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all group">
                  <Link to={`/course/${course.id}`} className="block overflow-hidden">
                    <motion.div className="h-36 sm:h-44 overflow-hidden">
                      <motion.img src={getCourseImage(course.id)} alt={course.title} className="w-full h-full object-cover img-smooth" loading="lazy" whileHover={{ scale: 1.08 }} transition={{ duration: 0.4 }} />
                    </motion.div>
                  </Link>
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-badge text-xs font-medium px-2 py-0.5 rounded-full">{course.category}</span>
                      <span className="text-xs text-muted-foreground">{course.level}</span>
                    </div>
                    <Link to={`/course/${course.id}`}>
                      <h3 className="font-heading font-bold text-foreground group-hover:text-primary transition-colors mb-3 text-sm sm:text-base">{course.title}</h3>
                    </Link>
                    <div className="flex items-center gap-3 sm:gap-4 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {liveStudents}</span>
                      <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-secondary" /> {course.rating}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-base sm:text-lg text-primary">{course.price}</span>
                      <div className="flex items-center gap-2">
                        {course.price !== "Free" && (
                          <button onClick={() => handleAddToCart(course)} disabled={inCart} className={`p-2 rounded-md border transition-colors ${inCart ? "border-secondary bg-secondary/10 text-secondary" : "border-border text-muted-foreground hover:text-primary hover:border-primary"}`} aria-label="Add to cart">
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                        )}
                        <Link to={`/course/${course.id}`} className="px-3 sm:px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity">
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">No courses found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default BrowseCourses;
