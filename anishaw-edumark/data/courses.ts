export interface Course {
  id: number;
  icon: string;
  tag: string;
  title: string;
  duration?: string;
  focus: string;
  purpose?: string;
  examples: string[];
  accentColor: string;
  accentBg: string;
}

export const courses: Course[] = [
  {
    id: 1,
    icon: "🎓",
    tag: "Diploma",
    title: "Diploma Courses",
    duration: "6 Months – 2 Years",
    focus:
      "In-depth knowledge and career-oriented training for long-term professional growth. Ideal for formal qualifications in computer and technology.",
    examples: [
      "DCA (Diploma in Computer Applications)",
      "Diploma in Digital Marketing",
      "Diploma in Web Development",
      "DCFA",
      "DOEACC",
    ],
    accentColor: "#f5c842",
    accentBg: "rgba(245,200,66,0.08)",
  },
  {
    id: 2,
    icon: "📜",
    tag: "Certificate",
    title: "Certificate Courses",
    duration: "1 – 6 Months",
    focus:
      "Short-term, skill-based programs for quick learning and immediate job application. Perfect for upskilling or adding credentials to your resume.",
    examples: [
      "MS Office Certification",
      "Basic Graphic Design",
      "Tally with GST",
      "Basic IT Skills",
      "Cyber Security Basics",
    ],
    accentColor: "#00d4ff",
    accentBg: "rgba(0,212,255,0.08)",
  },
  {
    id: 3,
    icon: "🔧",
    tag: "Vocational",
    title: "Vocational Courses",
    focus:
      "Practical, job-ready skills for direct employment or self-employment. Hands-on training in real-world workplace environments.",
    purpose: "Employment and Self-Employment",
    examples: [
      "Computer Hardware & Networking",
      "Office Assistant Training",
      "Retail Management",
      "Desktop Publishing (DTP)",
      "Data Entry Operations",
    ],
    accentColor: "#7c3aed",
    accentBg: "rgba(124,58,237,0.08)",
  },
  {
    id: 4,
    icon: "🚀",
    tag: "Skill Development",
    title: "Skills Development Courses",
    focus:
      "Boost personal and professional growth. Sharpen communication, confidence, and workplace readiness for a competitive world.",
    examples: [
      "Communication Skills",
      "Personality Development",
      "Interview Preparation",
      "Spoken English",
      "Time Management",
    ],
    accentColor: "#ec4899",
    accentBg: "rgba(236,72,153,0.08)",
  },
  {
    id: 5,
    icon: "💻",
    tag: "Programming",
    title: "Programming Courses",
    focus:
      "Master coding and software development. From beginner fundamentals to advanced frameworks — build the skills that power tomorrow's technology.",
    examples: [
      "Python",
      "Java",
      "C / C++",
      "Web Development (HTML, CSS, JS)",
      "Android App Development",
    ],
    accentColor: "#10b981",
    accentBg: "rgba(16,185,129,0.08)",
  },
  {
    id: 6,
    icon: "🌐",
    tag: "Language",
    title: "Language Courses",
    focus:
      "Enhance speaking, reading, and writing abilities. Open doors to global career opportunities with multilingual proficiency.",
    examples: [
      "English Speaking & Writing",
      "Hindi Typing",
      "French Language",
      "German Language",
      "Sanskrit",
    ],
    accentColor: "#f97316",
    accentBg: "rgba(249,115,22,0.08)",
  },
  {
    id: 7,
    icon: "🎨",
    tag: "Design",
    title: "Designing Software Courses",
    focus:
      "Unlock creative potential with industry-leading design tools. Create stunning visuals, videos, and digital experiences that stand out.",
    examples: [
      "Graphic Design (Photoshop, Illustrator)",
      "Video Editing (Premiere Pro)",
      "UI/UX Design",
      "CorelDRAW",
      "3D Design Basics",
    ],
    accentColor: "#e11d48",
    accentBg: "rgba(225,29,72,0.08)",
  },
  {
    id: 8,
    icon: "📣",
    tag: "Digital Marketing",
    title: "Digital Marketing Courses",
    focus:
      "Learn to grow businesses online with modern marketing strategies. Become proficient across all major digital channels and advertising platforms.",
    examples: [
      "SEO (Search Engine Optimization)",
      "Social Media Marketing",
      "Google Ads",
      "Facebook & Instagram Ads",
      "Content Marketing",
    ],
    accentColor: "#0ea5e9",
    accentBg: "rgba(14,165,233,0.08)",
  },
  {
    id: 9,
    icon: "📊",
    tag: "Data Analysis",
    title: "Data Analysis Courses",
    focus:
      "Gain the power to handle, interpret, and visualize data for smart business decisions. Work with the most in-demand analytical tools worldwide.",
    examples: [
      "Excel & Advanced Excel",
      "Power BI",
      "Tableau",
      "Python for Data Analysis",
      "Data Visualization",
    ],
    accentColor: "#14b8a6",
    accentBg: "rgba(20,184,166,0.08)",
  },
  {
    id: 10,
    icon: "📚",
    tag: "Coaching & Education",
    title: "Coaching & Education",
    focus:
      "Academic support and competitive exam preparation for students and aspiring candidates. Expert guidance to help you excel in exams and beyond.",
    examples: [
      "School Tuition (All Subjects)",
      "Competitive Exam Preparation",
      "Computer Coaching Classes",
      "Math & Science Tuition",
      "GK & Current Affairs",
    ],
    accentColor: "#a78bfa",
    accentBg: "rgba(167,139,250,0.08)",
  },
];
