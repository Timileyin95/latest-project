import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Calendar } from "lucide-react";

const ScheduleMeeting = () => {
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem("adminToken"); // Using common token storage
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("http://localhost:5001/api/meetings/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ topic, description, preferred_date: date }),
      });

      if (response.ok) {
        toast.success("Meeting request sent! We will contact you shortly.");
        navigate("/dashboard");
      } else {
        toast.error("Failed to schedule meeting.");
      }
    } catch (error) {
      toast.error("Server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5"/> Schedule a Live Meeting</CardTitle>
            <CardDescription>Book a session with an instructor for personalized guidance.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Topic</Label>
                <Input value={topic} onChange={(e) => setTopic(e.target.value)} required placeholder="e.g. Advanced Excel Doubts" />
              </div>
              <div className="space-y-2">
                <Label>Preferred Date & Time</Label>
                <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What specific questions do you have?" />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>{loading ? "Requesting..." : "Submit Request"}</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default ScheduleMeeting;