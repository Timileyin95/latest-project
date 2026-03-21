import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LogOut, UploadCloud, Trash2, Edit, FileVideo, Calendar, Check, X } from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);
  const [meetings, setMeetings] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    video_url: "", // Keeps track of existing URL during edit if no new file is uploaded
    tutor_name: "",
    duration: ""
  });

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin/login");
    toast.info("Logged out successfully");
  };
  
  const token = localStorage.getItem("adminToken");

  // Fetch courses on load
  const fetchCourses = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/content/courses", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) setCourses(data);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  const fetchMeetings = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/meetings", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) setMeetings(data);
    } catch (error) { console.error("Fetch Meetings Error:", error); }
  };

  useEffect(() => {
    fetchCourses();
    fetchMeetings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setVideoFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Use FormData to handle file uploads
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("tutor_name", formData.tutor_name);
    data.append("duration", formData.duration);
    data.append("video_url", formData.video_url); // Send existing URL in case we are editing and not changing video
    
    if (videoFile) {
      data.append("video", videoFile);
    }

    try {
      const url = editingId 
        ? `http://localhost:5001/api/content/courses/${editingId}`
        : "http://localhost:5001/api/content/courses";
        
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          // "Content-Type": "multipart/form-data", // Do NOT set this manually with FormData, fetch does it
          "Authorization": `Bearer ${token}` // Send the token for authentication
        },
        body: data,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success(editingId ? "Course updated successfully!" : "Course uploaded successfully!");
        resetForm();
        fetchCourses(); // Refresh list
      } else {
        toast.error(result.message || "Operation failed");
      }
    } catch (error) {
      console.error("Upload Error:", error);
      toast.error("Server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    try {
      await fetch(`http://localhost:5001/api/content/courses/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      toast.success("Course deleted.");
      fetchCourses();
    } catch (error) {
      toast.error("Failed to delete.");
    }
  };

  const handleEdit = (course: any) => {
    setEditingId(course.id);
    setFormData({
      title: course.title,
      description: course.description,
      video_url: course.video_url,
      tutor_name: course.tutor_name,
      duration: course.duration || ""
    });
    setVideoFile(null); // Reset file input
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ title: "", description: "", video_url: "", tutor_name: "", duration: "" });
    setVideoFile(null);
  };

  const handleMeetingStatus = async (id: number, status: string, link: string = "") => {
    let meetingLink = "";
    let preferredDate = "";

    if (status === 'approved') {
      meetingLink = prompt("Enter Meeting Link (e.g. Zoom URL):", link) || "";
      if (!meetingLink) return;
    } else if (status === 'rescheduled') {
      preferredDate = prompt("Enter new date and time (YYYY-MM-DD HH:mm):", new Date().toISOString().slice(0, 16).replace("T", " ")) || "";
      if (!preferredDate) return;
    }

    try {
      const response = await fetch(`http://localhost:5001/api/meetings/${id}`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status, meeting_link: meetingLink, preferred_date: preferredDate })
      });
      if (response.ok) {
        toast.success(`Meeting ${status}`);
        fetchMeetings();
      }
    } catch (e) { toast.error("Failed to update meeting"); }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Course Section */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {editingId ? <Edit className="w-5 h-5" /> : <UploadCloud className="w-5 h-5" />}
                {editingId ? "Edit Course" : "Upload New Course"}
              </CardTitle>
              <CardDescription>{editingId ? "Update course details below." : "Add new content to the website database."}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Course Title</Label>
                  <Input id="title" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. Advanced Excel Mastery" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tutor_name">Tutor Name</Label>
                    <Input id="tutor_name" name="tutor_name" value={formData.tutor_name} onChange={handleChange} placeholder="e.g. John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input id="duration" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 5h 30m" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="video">Video File</Label>
                  <Input id="video" type="file" accept="video/*" onChange={handleFileChange} />
                  {formData.video_url && (
                    <p className="text-xs text-muted-foreground truncate">Current: {formData.video_url}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" value={formData.description} onChange={handleChange} required rows={4} placeholder="Course details..." />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1" disabled={loading}>
                    {loading ? "Processing..." : (editingId ? "Update Course" : "Publish Course")}
                  </Button>
                  {editingId && (
                    <Button type="button" variant="outline" onClick={resetForm}>
                      Cancel
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Course List Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileVideo className="w-5 h-5" /> Manage Courses
              </CardTitle>
              <CardDescription>View and manage existing content.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-auto max-h-[600px]">
                {courses.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No courses found.</p>
                ) : (
                  <div className="space-y-4">
                    {courses.map((course) => (
                      <div key={course.id} className="flex items-start justify-between p-4 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors">
                        <div className="space-y-1">
                          <h3 className="font-semibold text-foreground">{course.title}</h3>
                          <p className="text-xs text-muted-foreground">Tutor: {course.tutor_name || "N/A"}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[200px]">{course.video_url}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="icon" variant="ghost" onClick={() => handleEdit(course)}>
                            <Edit className="w-4 h-4 text-primary" />
                          </Button>
                          <Button size="icon" variant="ghost" onClick={() => handleDelete(course.id)}>
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Meetings Section */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5"/> Live Meeting Requests</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="overflow-auto max-h-[400px]">
                 {meetings.length === 0 ? <p className="text-center text-muted-foreground">No pending meetings.</p> : (
                   <div className="space-y-4">
                     {meetings.map(m => (
                       <div key={m.id} className="flex justify-between items-center p-4 border rounded-lg bg-card">
                          <div>
                            <h4 className="font-bold">{m.topic}</h4>
                            <p className="text-sm text-muted-foreground">{m.user_email} • {new Date(m.preferred_date).toLocaleString()}</p>
                            <p className="text-sm mt-1">{m.description}</p>
                            <div className="mt-2">
                                <span className={`px-2 py-1 rounded text-xs ${m.status === 'approved' ? 'bg-green-100 text-green-800' : m.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{m.status.toUpperCase()}</span>
                                {m.meeting_link && <a href={m.meeting_link} target="_blank" rel="noreferrer" className="ml-2 text-xs text-blue-600 underline">Join Link</a>}
                            </div>
                          </div>
                          <div className="flex gap-2">
                             <Button size="sm" variant="outline" className="text-green-600" onClick={() => handleMeetingStatus(m.id, 'approved')}><Check className="w-4 h-4"/></Button>
                             <Button size="sm" variant="outline" className="text-red-600" onClick={() => handleMeetingStatus(m.id, 'rejected')}><X className="w-4 h-4"/></Button>
                             <Button size="sm" variant="outline" className="text-blue-600" onClick={() => handleMeetingStatus(m.id, 'rescheduled')}><Calendar className="w-4 h-4"/></Button>
                          </div>
                       </div>
                     ))}
                   </div>
                 )}
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;