export interface Course {
  id: number;
  title: string;
  category: string;
  level: string;
  students: number;
  rating: number;
  duration: string;
  price: string;
  description: string;
  syllabus: string[];
  tutor: {
    name: string;
    title: string;
    bio: string;
  };
}

export const allCourses: Course[] = [
  {
    id: 1, title: "Financial Accounting", category: "Foundation", level: "Beginner",
    students: 450, rating: 4.8, duration: "12 weeks", price: "₦25,000",
    description: "Master the fundamentals of financial accounting, including double-entry bookkeeping, financial statements, and accounting standards.",
    syllabus: ["Introduction to Accounting", "Double-Entry Bookkeeping", "Trial Balance", "Income Statement Preparation", "Balance Sheet", "Cash Flow Statements", "Accounting Standards (IFRS)", "Final Exam Preparation"],
    tutor: { name: "Dr. Adebayo Okonkwo", title: "Chartered Accountant (ICAN)", bio: "15+ years experience in accounting education with expertise in IFRS standards." },
  },
  {
    id: 2, title: "Business Law", category: "Foundation", level: "Beginner",
    students: 380, rating: 4.7, duration: "10 weeks", price: "₦25,000",
    description: "Comprehensive introduction to business law covering contracts, corporate governance, and regulatory frameworks.",
    syllabus: ["Sources of Law", "Law of Contract", "Agency Law", "Partnership Law", "Company Law", "Employment Law", "Dispute Resolution", "Exam Techniques"],
    tutor: { name: "Barrister Ngozi Eze", title: "Legal Practitioner & Lecturer", bio: "12 years in legal education specializing in business and corporate law." },
  },
  {
    id: 3, title: "Economics for Business", category: "Foundation", level: "Beginner",
    students: 320, rating: 4.6, duration: "10 weeks", price: "₦25,000",
    description: "Understand micro and macroeconomic principles as they apply to business decision-making.",
    syllabus: ["Demand & Supply", "Market Structures", "National Income", "Monetary Policy", "Fiscal Policy", "International Trade", "Economic Growth", "Revision & Practice"],
    tutor: { name: "Prof. Emeka Nwankwo", title: "Economics Professor", bio: "20 years teaching economics at university and professional levels." },
  },
  {
    id: 4, title: "Management Accounting", category: "Skills", level: "Intermediate",
    students: 520, rating: 4.9, duration: "14 weeks", price: "₦35,000",
    description: "Learn cost accounting, budgeting, variance analysis, and management decision-making techniques.",
    syllabus: ["Cost Classification", "Absorption & Marginal Costing", "Budgeting", "Standard Costing", "Variance Analysis", "Decision Making", "Performance Measurement", "Transfer Pricing", "Exam Strategy"],
    tutor: { name: "Mrs. Funke Adeyemi", title: "ACCA Fellow", bio: "Expert in management accounting with 10+ years of professional training experience." },
  },
  {
    id: 5, title: "Taxation", category: "Skills", level: "Intermediate",
    students: 490, rating: 4.8, duration: "14 weeks", price: "₦35,000",
    description: "Comprehensive coverage of personal and corporate taxation, tax planning, and compliance.",
    syllabus: ["Tax Framework", "Personal Income Tax", "Company Income Tax", "VAT & Withholding Tax", "Capital Gains Tax", "Tax Planning", "Tax Administration", "Exam Practice"],
    tutor: { name: "Mr. Chukwuma Obi", title: "Tax Consultant (CITN)", bio: "Certified tax practitioner with extensive experience in Nigerian tax law." },
  },
  {
    id: 6, title: "Audit & Assurance", category: "Skills", level: "Intermediate",
    students: 410, rating: 4.7, duration: "12 weeks", price: "₦35,000",
    description: "Learn auditing principles, procedures, internal controls, and professional ethics.",
    syllabus: ["Audit Framework", "Planning & Risk Assessment", "Internal Controls", "Audit Evidence", "Audit Procedures", "Reporting", "Professional Ethics", "Mock Exams"],
    tutor: { name: "Dr. Ibrahim Suleiman", title: "Audit Partner", bio: "Former Big 4 audit partner with deep expertise in assurance services." },
  },
  {
    id: 7, title: "Corporate Strategy", category: "Professional", level: "Advanced",
    students: 280, rating: 4.9, duration: "16 weeks", price: "₦50,000",
    description: "Advanced strategic management covering competitive analysis, corporate governance, and business transformation.",
    syllabus: ["Strategic Analysis", "Competitive Advantage", "Corporate Governance", "Risk Management", "Strategic Choices", "Strategy Implementation", "Business Ethics", "Case Study Practice"],
    tutor: { name: "Prof. Aisha Mohammed", title: "Strategy Consultant", bio: "International strategy consultant with MBA from London Business School." },
  },
  {
    id: 8, title: "Advanced Tax", category: "Professional", level: "Advanced",
    students: 260, rating: 4.8, duration: "16 weeks", price: "₦50,000",
    description: "Deep dive into complex tax planning, international taxation, and advanced compliance issues.",
    syllabus: ["Advanced Personal Tax", "Advanced Corporate Tax", "International Taxation", "Tax Planning Strategies", "Transfer Pricing", "Tax Disputes", "Ethics in Taxation", "Professional Exam Prep"],
    tutor: { name: "Mr. Chukwuma Obi", title: "Tax Consultant (CITN)", bio: "Certified tax practitioner with extensive experience in Nigerian tax law." },
  },
  {
    id: 9, title: "Financial Reporting", category: "Professional", level: "Advanced",
    students: 310, rating: 4.9, duration: "16 weeks", price: "₦50,000",
    description: "Master advanced financial reporting standards, group accounts, and complex accounting treatments.",
    syllabus: ["IFRS Framework", "Group Accounts", "Consolidated Statements", "Complex Financial Instruments", "Revenue Recognition", "Impairment", "Disclosure Requirements", "Professional Exam Prep"],
    tutor: { name: "Dr. Adebayo Okonkwo", title: "Chartered Accountant (ICAN)", bio: "15+ years experience in accounting education with expertise in IFRS standards." },
  },
  {
    id: 10, title: "Case Study", category: "Professional", level: "Advanced",
    students: 340, rating: 4.8, duration: "8 weeks", price: "₦50,000",
    description: "Integrative case study course bringing together all professional-level knowledge for real-world scenarios.",
    syllabus: ["Case Study Methodology", "Financial Analysis", "Strategic Recommendations", "Risk Assessment", "Ethics in Practice", "Presentation Skills", "Mock Case Studies", "Final Preparation"],
    tutor: { name: "Prof. Aisha Mohammed", title: "Strategy Consultant", bio: "International strategy consultant with MBA from London Business School." },
  },
  {
    id: 11, title: "Introduction to ACCA", category: "ACCA", level: "Beginner",
    students: 200, rating: 4.6, duration: "12 weeks", price: "₦30,000",
    description: "Get started on your ACCA journey with this introductory course covering the ACCA qualification structure.",
    syllabus: ["ACCA Overview", "Study Planning", "Accountant in Business", "Management Accounting Intro", "Financial Accounting Intro", "Exam Techniques", "Registration Guide", "Study Tips"],
    tutor: { name: "Mrs. Funke Adeyemi", title: "ACCA Fellow", bio: "Expert in management accounting with 10+ years of professional training experience." },
  },
  {
    id: 12, title: "ACCA Financial Management", category: "ACCA", level: "Intermediate",
    students: 180, rating: 4.7, duration: "14 weeks", price: "₦40,000",
    description: "ACCA FM paper covering financial management, investment appraisal, and business finance.",
    syllabus: ["Financial Management Function", "Financial Environment", "Working Capital", "Investment Appraisal", "Business Finance", "Cost of Capital", "Business Valuations", "Risk Management"],
    tutor: { name: "Dr. Ibrahim Suleiman", title: "Audit Partner", bio: "Former Big 4 audit partner with deep expertise in assurance services." },
  },
  {
    id: 13, title: "Basics of Accounting", category: "Free", level: "Beginner",
    students: 1200, rating: 4.5, duration: "4 weeks", price: "Free",
    description: "A free introductory course to help beginners understand the basics of accounting.",
    syllabus: ["What is Accounting?", "Basic Terminology", "The Accounting Equation", "Recording Transactions"],
    tutor: { name: "Dr. Adebayo Okonkwo", title: "Chartered Accountant (ICAN)", bio: "15+ years experience in accounting education with expertise in IFRS standards." },
  },
  {
    id: 14, title: "Exam Preparation Tips", category: "Free", level: "Beginner",
    students: 980, rating: 4.6, duration: "2 weeks", price: "Free",
    description: "Free guide on how to prepare effectively for professional accounting exams.",
    syllabus: ["Study Planning", "Time Management", "Exam Techniques", "Stress Management"],
    tutor: { name: "Mrs. Funke Adeyemi", title: "ACCA Fellow", bio: "Expert in management accounting with 10+ years of professional training experience." },
  },
  {
    id: 15, title: "Tax Fundamentals", category: "Free", level: "Beginner",
    students: 750, rating: 4.4, duration: "3 weeks", price: "Free",
    description: "Free course covering the fundamentals of taxation in Nigeria.",
    syllabus: ["Introduction to Tax", "Types of Taxes", "Tax Computation Basics"],
    tutor: { name: "Mr. Chukwuma Obi", title: "Tax Consultant (CITN)", bio: "Certified tax practitioner with extensive experience in Nigerian tax law." },
  },
];

export const categories = ["All", "Foundation", "Skills", "Professional", "ACCA", "Free"];
