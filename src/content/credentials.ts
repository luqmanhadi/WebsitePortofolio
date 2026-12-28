// Certificates, education & leadership — sourced from
// Luqman_Hadi_Sudiana_CV_2026.pdf.

export interface Certificate {
  title: string;
  issuer?: string;
  year?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period?: string;
  note?: string;
}

export interface Leadership {
  role: string;
  org: string;
  period?: string;
  note?: string;
}

export const certificates: Certificate[] = [
  {
    title: "SQL Essentials for Business Analysts and Data Professionals",
    year: "2024",
  },
  {
    title: "Intensive Bootcamp UI/UX Design",
    issuer: "MySkill",
    year: "2023",
  },
  {
    title: "Master Digital Product Designer: UX Research & UI Design",
    year: "2022",
  },
];

export const education: Education[] = [
  {
    degree: "B.Sc. in Software Engineering",
    institution: "Telkom University",
    period: "Sep 2019 – Jan 2024",
    note: "GPA 3.16/4.00",
  },
  {
    degree: "Co-Creation on Research of Entrepreneurship (Non-degree)",
    institution: "Institut Teknologi Bandung",
    period: "Sep – Dec 2023",
  },
];

export const leadership: Leadership[] = [
  {
    role: "Chairman, Software Engineering Student Association",
    org: "Telkom University",
    period: "Dec 2021 – Dec 2022",
    note: "Coordinated activities involving 48+ committee members and a student community of 450+.",
  },
];
