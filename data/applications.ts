export type ApplicationStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export interface Application {
  id: number;
  company: string;
  position: string;
  status: ApplicationStatus;
  appliedDate: string;
}

export const applications: Application[] = [
  {
    id: 1,
    company: "Google",
    position: "Frontend Developer",
    status: "Interview",
    appliedDate: "2026-12-01",
  },
  {
    id: 2,
    company: "Microsoft",
    position: "React Developer",
    status: "Applied",
    appliedDate: "2026-11-28",
  },
  {
    id: 3,
    company: "Amazon",
    position: "UI Engineer",
    status: "Rejected",
    appliedDate: "2026-11-25",
  },
  {
    id: 4,
    company: "Adobe",
    position: "Senior Frontend Developer",
    status: "Offer",
    appliedDate: "2026-11-22",
  },
];
