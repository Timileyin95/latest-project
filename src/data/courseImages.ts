import courseAccounting from "@/assets/course-accounting.jpg";
import courseLaw from "@/assets/course-law.jpg";
import courseEconomics from "@/assets/course-economics.jpg";
import courseTax from "@/assets/course-tax.jpg";
import courseAudit from "@/assets/course-audit.jpg";
import courseStrategy from "@/assets/course-strategy.jpg";
import courseAcca from "@/assets/course-acca.jpg";
import courseFree from "@/assets/course-free.jpg";

// Map course ID to its image
const courseImageMap: Record<number, string> = {
  1: courseAccounting,   // Financial Accounting
  2: courseLaw,          // Business Law
  3: courseEconomics,     // Economics for Business
  4: courseAccounting,    // Management Accounting
  5: courseTax,          // Taxation
  6: courseAudit,         // Audit & Assurance
  7: courseStrategy,      // Corporate Strategy
  8: courseTax,          // Advanced Tax
  9: courseAccounting,    // Financial Reporting
  10: courseStrategy,     // Case Study
  11: courseAcca,         // Introduction to ACCA
  12: courseAcca,         // ACCA Financial Management
  13: courseFree,         // Basics of Accounting
  14: courseFree,         // Exam Preparation Tips
  15: courseFree,         // Tax Fundamentals
};

export const getCourseImage = (courseId: number): string => {
  return courseImageMap[courseId] || courseFree;
};
