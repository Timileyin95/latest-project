import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { BookOpen, Clock, Users, Star, CheckCircle, User, ArrowLeft, ShoppingCart, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { allCourses } from "@/data/courses";
import { getCourseImage } from "@/data/courseImages";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, isInCart } = useCart();
  const { toast } = useToast();
  const course = allCourses.find((c) => c.id === Number(id));
  const [liveStudents, setLiveStudents] = useState(course?.students || 0);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    if (!course) return;
    
    const checkEnrollment = async () => {
      const token = localStorage.getItem("adminToken");
      if (!token) return;

      try {
        const res = await fetch(`http://localhost:5001/api/student/enrollment/${course.id}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const data = await res.json();
        setIsEnrolled(data.enrolled);
      } catch (e) {
        console.error("Error checking enrollment", e);
      }
    };
    checkEnrollment();
  }, [course]);

  if (!course) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <BookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold text-foreground mb-4">Course Not Found</h1>
          <Link to="/courses" className="text-primary hover:underline">Browse all courses</Link>
        </div>
      </Layout>
    );
  }

  const alreadyInCart = isInCart(course.id);

  const handleAddToCart = () => {
    addItem({ id: course.id, title: course.title, price: course.price, category: course.category, duration: course.duration });
    toast({ title: "Added to Cart!", description: `${course.title} has been added to your cart.` });
  };

  const handleEnroll = () => {
    if (!alreadyInCart) {
      addItem({ id: course.id, title: course.title, price: course.price, category: course.category, duration: course.duration });
    }
    navigate("/cart");
  };

  return (
    <Layout>
      <section className="bg-cta-gradient py-12 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={getCourseImage(course.id)} alt="" className="w-full h-full object-cover blur-2xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/courses" className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Courses
          </Link>
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground mb-4">
                {course.title}
              </motion.h1>
              <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80 text-sm">
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {course.duration}</span>
                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {liveStudents} students</span>
                <span className="flex items-center gap-1"><Star className="w-4 h-4" /> {course.rating}</span>
                <span className="bg-primary-foreground/20 px-3 py-0.5 rounded-full text-xs font-medium">{course.category} · {course.level}</span>
              </div>
            </div>
            <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} src={getCourseImage(course.id)} alt={course.title} className="w-full lg:w-64 h-40 lg:h-44 object-cover rounded-xl shadow-lg border border-primary-foreground/10 hidden sm:block" loading="eager" />
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2 space-y-10">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-4">About This Course</h2>
                <p className="text-muted-foreground leading-relaxed">{course.description}</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-4">Course Syllabus</h2>
                <div className="space-y-2">
                  {course.syllabus.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <span className="text-xs text-muted-foreground">Week {i + 1}</span>
                        <p className="text-sm font-medium text-foreground">{item}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h2 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-4">Your Tutor</h2>
                <div className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card">
                  <div className="w-14 h-14 rounded-full bg-teal-light flex items-center justify-center shrink-0">
                    <User className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground">{course.tutor.name}</h3>
                    <p className="text-xs text-primary font-medium mb-2">{course.tutor.title}</p>
                    <p className="text-sm text-muted-foreground">{course.tutor.bio}</p>
                  </div>
                </div>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <div className="sticky top-24 p-6 rounded-2xl border border-border bg-card shadow-sm">
                <div className="text-3xl font-heading font-extrabold text-primary mb-1">{course.price}</div>
                <p className="text-xs text-muted-foreground mb-6">Full course access</p>
                
                {isEnrolled ? (
                  <Button className="w-full mb-3 gap-2 bg-green-600 hover:bg-green-700" size="lg" onClick={() => navigate("/dashboard")}>
                    <PlayCircle className="w-5 h-5" /> Access Course Now
                  </Button>
                ) : (
                  <>
                  <Button onClick={handleEnroll} className="w-full mb-3 gap-2" size="lg">Enroll Now</Button>
                  {course.price !== "Free" && (
                  <Button variant={alreadyInCart ? "secondary" : "outline"} className="w-full gap-2" size="lg" onClick={handleAddToCart} disabled={alreadyInCart}>
                    <ShoppingCart className="w-4 h-4" />
                    {alreadyInCart ? "In Cart" : "Add to Cart"}
                  </Button>
                  )}
                  </>
                )}
                
                <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                  <div className="flex justify-between"><span>Duration</span><span className="font-medium text-foreground">{course.duration}</span></div>
                  <div className="flex justify-between"><span>Level</span><span className="font-medium text-foreground">{course.level}</span></div>
                  <div className="flex justify-between"><span>Category</span><span className="font-medium text-foreground">{course.category}</span></div>
                  <div className="flex justify-between"><span>Enrolled</span><span className="font-medium text-foreground">{liveStudents}</span></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CourseDetail;
