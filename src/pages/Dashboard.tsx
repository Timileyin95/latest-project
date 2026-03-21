import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlayCircle, Eye, LogOut, Search, Clock } from "lucide-react";
import { getCourseImage } from "@/data/courseImages";
import { toast } from "sonner";

const Dashboard = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortOption, setSortOption] = useState("newest");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      // Try to get token from adminToken (used for both roles in this app)
      const token = localStorage.getItem("adminToken");
      
      if (!token) {
        toast.error("Please login to view your dashboard");
        navigate("/login");
        return;
      }

      try {
        // 1. Fetch all courses
        const coursesRes = await fetch("http://localhost:5001/api/content/courses");
        const coursesData = await coursesRes.json();

        // 2. Fetch user enrollments
        const enrollRes = await fetch("http://localhost:5001/api/student/enrollments", {
             headers: { "Authorization": `Bearer ${token}` }
        });
        
        if (enrollRes.ok) {
            const enrollData = await enrollRes.json();
            setEnrolledIds(enrollData.enrolledIds || []);
        }
        
        if (coursesRes.ok) setCourses(coursesData);

      } catch (error) {
        console.error("Dashboard fetch error", error);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading) {
      return <Layout><div className="flex justify-center items-center h-[50vh]">Loading your courses...</div></Layout>;
  }

  const parsePrice = (p: any) => {
    if (!p || p === "Free") return 0;
    return Number(String(p).replace(/[^0-9.]/g, ""));
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.tutor_name?.toLowerCase().includes(searchQuery.toLowerCase());

    const isEnrolled = enrolledIds.includes(course.id);
    if (filterStatus === "enrolled") return matchesSearch && isEnrolled;
    if (filterStatus === "not-enrolled") return matchesSearch && !isEnrolled;
    return matchesSearch;
  }).sort((a, b) => {
    if (sortOption === "price-asc") {
      return parsePrice(a.price) - parsePrice(b.price);
    }
    if (sortOption === "price-desc") {
      return parsePrice(b.price) - parsePrice(a.price);
    }
    return 0; // Keep original order (Newest/Server order)
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
             <h1 className="text-3xl font-bold">Student Dashboard</h1>
             <Button variant="outline" onClick={() => { localStorage.removeItem("adminToken"); navigate("/login"); }}>
                 <LogOut className="w-4 h-4 mr-2"/> Logout
             </Button>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search courses by title, tutor, or description..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select
            className="h-10 w-full md:w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Courses</option>
            <option value="enrolled">Enrolled</option>
            <option value="not-enrolled">Not Enrolled</option>
          </select>
          <select
            className="h-10 w-full md:w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map(course => {
                const isEnrolled = enrolledIds.includes(course.id);
                return (
                    <Card key={course.id} className="flex flex-col h-full overflow-hidden hover:shadow-lg transition-shadow">
                       <div className="h-40 overflow-hidden bg-gray-100">
                           <img src={getCourseImage(course.id) || course.video_url} alt={course.title} className="w-full h-full object-cover" />
                       </div>
                       <CardHeader>
                         <CardTitle className="text-xl line-clamp-1">{course.title}</CardTitle>
                         <div className="flex items-center justify-between text-sm text-muted-foreground mt-1">
                            <CardDescription className="m-0">{course.tutor_name}</CardDescription>
                            {course.duration && <span className="flex items-center gap-1 text-xs"><Clock className="w-3 h-3" /> {course.duration}</span>}
                         </div>
                       </CardHeader>
                       <CardContent className="flex-grow">
                          <p className="text-sm text-muted-foreground line-clamp-3">{course.description}</p>
                       </CardContent>
                       <CardFooter className="pt-0">
                         {isEnrolled ? (
                             <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => window.open(course.video_url, '_blank')}>
                                <PlayCircle className="mr-2 h-4 w-4"/> Access Course
                             </Button>
                         ) : (
                             <div className="w-full flex items-center justify-between gap-4">
                                <span className="font-bold text-lg text-primary">{course.price || "Paid"}</span>
                                <Button variant="secondary" onClick={() => navigate(`/course/${course.id}`)}>
                                   <Eye className="mr-2 h-4 w-4"/> View Details
                                </Button>
                             </div>
                         )}
                       </CardFooter>
                    </Card>
                )
            })}
            {filteredCourses.length === 0 && courses.length > 0 && <p className="text-muted-foreground col-span-full text-center py-8">No courses found matching your search.</p>}
            {courses.length === 0 && <p className="text-muted-foreground col-span-full text-center">No courses available at the moment.</p>}
         </div>
      </div>
    </Layout>
  );
};

export default Dashboard;