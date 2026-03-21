import Layout from "@/components/Layout";
import HeroSection from "@/components/home/HeroSection";
import CourseCategoriesSection from "@/components/home/CourseCategoriesSection";
import PlatformBenefitsSection from "@/components/home/PlatformBenefitsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import StatsSection from "@/components/home/StatsSection";
import PartnersSection from "@/components/home/PartnersSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <CourseCategoriesSection />
      <PlatformBenefitsSection />
      <TestimonialsSection />
      <CTASection />
      <StatsSection />
      <PartnersSection />
      {/* Hero Section with Shape Layout */}
      <section className="relative overflow-hidden bg-background pt-20 pb-16 md:pt-32 md:pb-24">
        {/* Background Shape Layout (Blob) */}
        <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4 transform pointer-events-none">
            <svg
              viewBox="0 0 500 500"
              className="h-[600px] w-[600px] sm:h-[800px] sm:w-[800px] text-primary/10 opacity-60 blur-3xl"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="currentColor"
                d="M428.4,264.8c12.1-27.4,6.7-60.6-5.8-90.1c-16.6-39.2-46.7-72.1-85.3-88.8c-45.7-19.8-99.3-12.7-142,12.7
                c-39.6,23.5-69.2,63.2-80.1,108.6c-10.1,42.2-2.1,88.3,27.1,120.3c26.4,29,66.1,43.4,105.1,46.5c44.8,3.6,90.3-10.4,124.9-39.8
                C404.9,307.2,419.5,285,428.4,264.8z"
              />
            </svg>
        </div>

        {/* Main Content Container with Adjusted Padding */}
        <div className="container mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-foreground mb-6 leading-tight">
                Master Your <span className="text-primary relative inline-block">
                  Professional Exams
                  <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/20 -z-10 rounded-sm"></span>
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Join thousands of students achieving their certification goals with our expert-led video courses and comprehensive study materials.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link to="/courses">
                  <Button size="lg" className="h-12 px-8 rounded-full gap-2 text-base shadow-lg shadow-primary/20 hover:shadow-xl transition-all">
                    Explore Courses <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline" size="lg" className="h-12 px-8 rounded-full text-base border-2 hover:bg-muted/50">
                    Learn More
                  </Button>
                </Link>
              </div>
              
              <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4 text-sm text-muted-foreground font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" /> <span>Expert Tutors</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" /> <span>Lifetime Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" /> <span>Verified Certificates</span>
                </div>
              </div>
            </div>
            
            {/* Right Image/Visual with Shape Layout */}
            <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-card">
                   <img 
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop" 
                    alt="Students learning together" 
                    className="w-full h-auto object-cover aspect-[4/3]"
                   />
                   {/* Gradient Overlay */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
                </div>
                 {/* Decorative Offset Border Shape */}
                <div className="absolute -top-4 -right-4 -z-10 w-full h-full border-2 border-primary/20 rounded-3xl hidden md:block" />
                <div className="absolute -bottom-4 -left-4 -z-10 w-full h-full bg-primary/5 rounded-3xl hidden md:block" />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
