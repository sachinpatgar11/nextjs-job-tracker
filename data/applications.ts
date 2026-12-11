export type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export interface Application {
  id: number;
  company: string;
  position: string;
  status: ApplicationStatus;
  appliedDate: string;
  location: string;
  employmentType: "Full-time" | "Part-time" | "Contract" | "Internship";
  jobUrl: string;
  salaryRange: string;
  notes: string;
}

export const applications: Application[] = [
  {
    id: 1,
    company: "Google",
    position: "Frontend Developer",
    status: "Interview",
    appliedDate: "2026-12-01",
    location: "Bangalore",
    employmentType: "Full-time",
    jobUrl: "https://careers.google.com/",
    salaryRange: "₹12–18 LPA",
    notes: "Technical interview scheduled.",
  },
  {
    id: 2,
    company: "Microsoft",
    position: "React Developer",
    status: "Applied",
    appliedDate: "2026-11-28",
    location: "Bangalore",
    employmentType: "Full-time",
    jobUrl: "https://careers.google.com/",
    salaryRange: "₹12–18 LPA",
    notes: "Technical interview scheduled.",
  },
  {
    id: 3,
    company: "Amazon",
    position: "UI Engineer",
    status: "Rejected",
    appliedDate: "2026-11-25",
    location: "Bangalore",
    employmentType: "Full-time",
    jobUrl: "https://careers.google.com/",
    salaryRange: "₹12–18 LPA",
    notes: "Technical interview scheduled.",
  },
  {
    id: 4,
    company: "Adobe",
    position: "Senior Frontend Developer",
    status: "Offer",
    appliedDate: "2026-11-22",
    location: "Bangalore",
    employmentType: "Full-time",
    jobUrl: "https://careers.google.com/",
    salaryRange: "₹12–18 LPA",
    notes: "Technical interview scheduled.",
  },
];
