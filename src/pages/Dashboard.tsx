import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  BookOpen, CreditCard, User, LogOut, Clock, CheckCircle,
  TrendingUp, BarChart3, Calendar, Play, Settings
} from "lucide-react";

interface EnrolledCourse {
  id: string;
  course_id: number;
  progress: number;
  lessons_completed: number;
  total_lessons: number;
  enrolled_at: string;
  course_title?: string;
  course_category?: string;
  course_duration?: string;
}

interface PaymentRecord {
  id: string;
  course_id: number;
  amount: string;
  status: string;
  created_at: string;
  course_title?: string;
}

const Dashboard = () => {
  const { user, profile, loading: authLoading, signOut, updateProfile } = useAuth();
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [enrollments, setEnrollments] = useState<EnrolledCourse[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (profile) {
      setProfileName(profile.full_name);
      setProfileEmail(profile.email);
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      setDataLoading(true);
      // Fetch enrollments with course info
      const { data: enrollData } = await supabase
        .from("enrollments")
        .select("*")
        .eq("user_id", user.id);

      const { data: coursesData } = await supabase.from("courses").select("*");
      const courseMap = new Map(coursesData?.map(c => [c.id, c]) || []);

      const enrichedEnrollments = (enrollData || []).map(e => ({
        ...e,
        course_title: courseMap.get(e.course_id)?.title || "Unknown",
        course_category: courseMap.get(e.course_id)?.category || "",
        course_duration: courseMap.get(e.course_id)?.duration || "",
      }));
      setEnrollments(enrichedEnrollments);

      // Fetch payments
      const { data: payData } = await supabase
        .from("payments")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      const enrichedPayments = (payData || []).map(p => ({
        ...p,
        course_title: courseMap.get(p.course_id)?.title || "Unknown",
      }));
      setPayments(enrichedPayments);
      setDataLoading(false);
    };
    fetchData();
  }, [user]);

  const handleLogout = async () => {
    await signOut();
    toast({ title: "Logged out", description: "See you next time!" });
    navigate("/");
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ full_name: profileName, email: profileEmail });
    toast({ title: "Profile Updated!", description: "Your changes have been saved." });
  };

  if (authLoading || !user || !profile) return null;

  const totalProgress = enrollments.length > 0
    ? Math.round(enrollments.reduce((a, c) => a + c.progress, 0) / enrollments.length)
    : 0;

  const totalSpent = payments
    .filter(p => p.status === "completed")
    .reduce((sum, p) => sum + Number(p.amount.replace(/[^0-9]/g, "")), 0);

  return (
    <Layout>
      <section className="bg-cta-gradient py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary-foreground/15 flex items-center justify-center">
                <span className="text-2xl sm:text-3xl font-heading font-extrabold text-primary-foreground">
                  {profile.full_name.charAt(0).toUpperCase() || "U"}
                </span>
              </motion.div>
              <div>
                <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl sm:text-3xl font-heading font-extrabold text-primary-foreground">
                  Welcome, {profile.full_name || "Student"}!
                </motion.h1>
                <p className="text-primary-foreground/70 text-sm">{profile.email}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2 bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/20">
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {[
              { label: "Enrolled", value: enrollments.length, icon: BookOpen, color: "text-primary" },
              { label: "Avg Progress", value: `${totalProgress}%`, icon: TrendingUp, color: "text-secondary" },
              { label: "Completed", value: enrollments.filter(c => c.progress === 100).length, icon: CheckCircle, color: "text-primary" },
              { label: "Total Spent", value: totalSpent > 0 ? `₦${(totalSpent / 1000).toFixed(0)}K` : "₦0", icon: CreditCard, color: "text-secondary" },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -3 }} className="p-4 sm:p-5 rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <BarChart3 className="w-3.5 h-3.5 text-muted-foreground/40" />
                </div>
                <div className="text-xl sm:text-2xl font-heading font-extrabold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <Tabs defaultValue="courses" className="space-y-6">
            <TabsList className="w-full grid grid-cols-3 h-12 rounded-xl">
              <TabsTrigger value="courses" className="gap-1.5 text-xs sm:text-sm rounded-lg data-[state=active]:shadow-sm">
                <BookOpen className="w-4 h-4" /> <span className="hidden sm:inline">My</span> Courses
              </TabsTrigger>
              <TabsTrigger value="payments" className="gap-1.5 text-xs sm:text-sm rounded-lg data-[state=active]:shadow-sm">
                <CreditCard className="w-4 h-4" /> Payments
              </TabsTrigger>
              <TabsTrigger value="profile" className="gap-1.5 text-xs sm:text-sm rounded-lg data-[state=active]:shadow-sm">
                <Settings className="w-4 h-4" /> Profile
              </TabsTrigger>
            </TabsList>

            <TabsContent value="courses" className="space-y-4">
              {dataLoading ? (
                <div className="text-center py-14 text-muted-foreground text-sm">Loading courses...</div>
              ) : enrollments.length === 0 ? (
                <div className="text-center py-14">
                  <BookOpen className="w-14 h-14 text-muted-foreground/20 mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4 text-sm">No courses enrolled yet</p>
                  <Link to="/courses"><Button size="sm">Browse Courses</Button></Link>
                </div>
              ) : (
                enrollments.map((course, i) => (
                  <motion.div key={course.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ scale: 1.005 }} className="p-4 sm:p-6 rounded-xl border border-border bg-card hover:border-primary/30 transition-all">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-3 mb-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <BookOpen className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <Link to={`/course/${course.course_id}`} className="font-heading font-bold text-foreground hover:text-primary transition-colors text-sm sm:text-base">
                            {course.course_title}
                          </Link>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className="bg-badge text-xs font-medium px-2 py-0.5 rounded-full">{course.course_category}</span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> {course.course_duration}</span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(course.enrolled_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-heading font-extrabold text-primary">{course.progress}%</span>
                        <Link to={`/course/${course.course_id}`}>
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                            <Play className="w-4 h-4 text-primary-foreground ml-0.5" />
                          </motion.div>
                        </Link>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Progress value={course.progress} className="h-2.5 rounded-full" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{course.lessons_completed} of {course.total_lessons} lessons completed</span>
                        <span>{course.progress === 100 ? "🎉 Complete!" : "In Progress"}</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </TabsContent>

            <TabsContent value="payments">
              <div className="rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-3 sm:p-4 font-semibold text-foreground text-xs uppercase tracking-wide">ID</th>
                        <th className="text-left p-3 sm:p-4 font-semibold text-foreground text-xs uppercase tracking-wide">Course</th>
                        <th className="text-left p-3 sm:p-4 font-semibold text-foreground text-xs uppercase tracking-wide">Amount</th>
                        <th className="text-left p-3 sm:p-4 font-semibold text-foreground text-xs uppercase tracking-wide hidden sm:table-cell">Date</th>
                        <th className="text-left p-3 sm:p-4 font-semibold text-foreground text-xs uppercase tracking-wide">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.length === 0 ? (
                        <tr><td colSpan={5} className="p-8 text-center text-muted-foreground text-sm">No payments yet</td></tr>
                      ) : payments.map((p, i) => (
                        <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }} className="border-t border-border hover:bg-muted/30 transition-colors">
                          <td className="p-3 sm:p-4 text-muted-foreground font-mono text-xs">{p.id.slice(0, 8)}</td>
                          <td className="p-3 sm:p-4 text-foreground font-medium text-sm">{p.course_title}</td>
                          <td className="p-3 sm:p-4 font-heading font-bold text-foreground">{p.amount}</td>
                          <td className="p-3 sm:p-4 text-muted-foreground hidden sm:table-cell">{new Date(p.created_at).toLocaleDateString()}</td>
                          <td className="p-3 sm:p-4">
                            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${p.status === "completed" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}>
                              {p.status === "completed" ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                              {p.status === "completed" ? "Completed" : "Pending"}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="profile">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 p-6 rounded-xl border border-border bg-card text-center">
                  <motion.div whileHover={{ scale: 1.05 }} className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl font-heading font-extrabold text-primary">
                      {profile.full_name.charAt(0).toUpperCase() || "U"}
                    </span>
                  </motion.div>
                  <h3 className="font-heading font-bold text-foreground text-lg">{profile.full_name}</h3>
                  <p className="text-sm text-muted-foreground">{profile.email}</p>
                  <div className="mt-4 pt-4 border-t border-border space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Courses</span>
                      <span className="font-semibold text-foreground">{enrollments.length}</span>
                    </div>
                  </div>
                </motion.div>

                <motion.form initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} onSubmit={handleProfileUpdate} className="lg:col-span-3 p-6 rounded-xl border border-border bg-card space-y-5">
                  <h3 className="font-heading font-bold text-foreground flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" /> Edit Profile
                  </h3>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">Full Name</label>
                    <Input value={profileName} onChange={(e) => setProfileName(e.target.value)} className="h-11 rounded-xl" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} className="h-11 rounded-xl" disabled />
                    <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                  </div>
                  <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full h-11 rounded-xl">Save Changes</Button>
                  </motion.div>
                </motion.form>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
