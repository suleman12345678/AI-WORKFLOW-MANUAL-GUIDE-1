export type SectionId =
  | "login"
  | "dashboards"
  | "candidates"
  | "jobs"
  | "pipeline"
  | "settings";

export interface ScreenImage {
  src: string;
  alt: string;
  label: string;
}

export interface ExplanationItem {
  title: string;
  description: string;
}

export interface GuideModule {
  id: SectionId;
  navLabel: string;
  title: string;
  summary: string;
  images: ScreenImage[];
  explanations: ExplanationItem[];
}

export const GUIDE_MODULES: GuideModule[] = [
  {
    id: "login",
    navLabel: "Login",
    title: "Login",
    summary:
      "The entry point to Kaizan where recruiters sign in with their email and password to access the recruitment workspace.",
    images: [
      {
        src: "/images/login.png",
        alt: "Kaizan Login Screen",
        label: "Sign-In Screen",
      },
    ],
    explanations: [
      {
        title: "Workspace Preview (Left Panel)",
        description:
          "Highlights Kaizan's automated WhatsApp screening with a sample candidate card (name, phone number, 8.5/10 score), sample chat bubbles, and a 5-step stage bar (Lead, Resume, Screening, Interview, Offer).",
      },
      {
        title: "Recruiter Sign-In Form (Right Panel)",
        description:
          "Enter your registered Email and Password and click Sign in to open the Dashboard. A theme toggle icon in the top-right corner switches between dark and light display modes.",
      },
    ],
  },
  {
    id: "dashboards",
    navLabel: "Dashboards",
    title: "Dashboards",
    summary:
      "Real-time recruitment overview showing candidate KPIs, pipeline funnel distribution, top parsed skills, and recent applicant activity.",
    images: [
      {
        src: "/images/dashboards1.png",
        alt: "Dashboard Overview Metrics and Funnel",
        label: "1. Overview, Pipeline Funnel & Top Skills",
      },
      {
        src: "/images/dashboards2.png",
        alt: "Dashboard Recent Candidates Table",
        label: "2. Recent Candidates Feed",
      },
    ],
    explanations: [
      {
        title: "KPI Summary Cards & Quick Actions",
        description:
          "Displays Total candidates, Active jobs, In screening, and In interview counts alongside quick buttons to open Candidates or + Create job, plus Ask Copilot in the top header.",
      },
      {
        title: "Pipeline Funnel & Top Skills",
        description:
          "Breaks down candidates across Resume, Screening, Interview, Offered, and Rejected with percentages and Average screening score (out of 10), paired with a ranked list of top candidate skills.",
      },
      {
        title: "Recent Candidates Table",
        description:
          "Lists the latest active applicants with their phone number, matched Role, current Stage badge, AI Score, and last Updated timestamp, with a View all link to the full directory.",
      },
    ],
  },
  {
    id: "candidates",
    navLabel: "Candidates",
    title: "Candidates",
    summary:
      "Central applicant directory for searching, filtering, reviewing WhatsApp screening conversations, and exporting candidate data.",
    images: [
      {
        src: "/images/candidates.png",
        alt: "Candidates Directory Page",
        label: "Candidates List & Controls",
      },
    ],
    explanations: [
      {
        title: "Stage Tabs, Search & Filters",
        description:
          "Filter applicants by All, Resume, Screening, Interview, Offered, or Rejected stages, search by name/phone/email, or apply advanced Filters.",
      },
      {
        title: "View Switcher, Bulk Select & Export",
        description:
          "Switch between Table and Cards views, use Select all for bulk actions, click + Add candidate to add someone manually, or export records as CSV or JSON.",
      },
      {
        title: "Candidate Rows & Quick Actions",
        description:
          "Each row shows contact info, matched Role, AI Score, Stage, Status (Completed or In progress), Last message preview, and action icons to view details/chat or inspect/generate a resume.",
      },
    ],
  },
  {
    id: "jobs",
    navLabel: "Jobs",
    title: "Jobs",
    summary:
      "Manage open and closed job descriptions that the WhatsApp AI agent uses to match and score incoming candidates.",
    images: [
      {
        src: "/images/jobs.png",
        alt: "Job Descriptions Management Page",
        label: "Job Descriptions List",
      },
    ],
    explanations: [
      {
        title: "Create & Filter Jobs",
        description:
          "Use + Create job to add a new role, search by job title, ID, or company, and toggle between All, Active, and Closed job openings.",
      },
      {
        title: "Role Details & Actions",
        description:
          "Displays Job title and ID (e.g., JD-1842), Company and industry, Type and location, and Active status. Click View to inspect/edit a role or Close to mark a position filled.",
      },
    ],
  },
  {
    id: "pipeline",
    navLabel: "Pipeline",
    title: "Pipeline",
    summary:
      "Visual 8-stage Kanban board tracking job applications from initial application through screening, interviews, offer, hire, or rejection.",
    images: [
      {
        src: "/images/pipeline1.png",
        alt: "Pipeline Stages Applied to Shortlisted",
        label: "1. Applied → Screening → Screened → Shortlisted",
      },
      {
        src: "/images/pipeline2.png",
        alt: "Pipeline Stages Interview to Rejected",
        label: "2. Interview → Offered → Hired → Rejected",
      },
    ],
    explanations: [
      {
        title: "Board Filters",
        description:
          "Filter applications by a specific job (All jobs dropdown), search by candidate name or phone number, or segment by All, Blue collar, and White collar roles.",
      },
      {
        title: "Early & Screening Stages (Left Image)",
        description:
          "Tracks applicants across Applied, Screening, Screened, and Shortlisted. Each card shows the candidate name, role, AI score badge, collar tag, and last update time.",
      },
      {
        title: "Final Decision Stages (Right Image)",
        description:
          "Tracks candidates progressing through Interview, Offered, Hired, and Rejected columns as you scroll horizontally across the board.",
      },
    ],
  },
  {
    id: "settings",
    navLabel: "Settings",
    title: "Settings",
    summary:
      "Configure agency branding, Meta WhatsApp Cloud API credentials, webhook endpoints, and OpenAI settings for screening and voice-note transcription.",
    images: [
      {
        src: "/images/settings1.png",
        alt: "Settings General and WhatsApp Configuration",
        label: "1. General & WhatsApp (Meta Cloud API)",
      },
      {
        src: "/images/settings2.png",
        alt: "Settings OpenAI and Voice Transcription",
        label: "2. OpenAI & Voice Note Transcription",
      },
    ],
    explanations: [
      {
        title: "General & Agency Name",
        description:
          "Sets the Agency name displayed on public job pages and used by the WhatsApp AI agent when introducing itself to candidates. All saved credentials are encrypted.",
      },
      {
        title: "WhatsApp (Meta Cloud API)",
        description:
          "Configure your permanent Access token, Phone number ID, optional Business account ID, App secret, Webhook verify token, Webhook callback URL, and optional Apply number override, then verify with Test connection.",
      },
      {
        title: "OpenAI & Voice Notes",
        description:
          "Enter your OpenAI API key and chat Model (powers the WhatsApp agent, Copilot, resume builder, and JD writer), enable Transcribe voice notes with a transcription model (e.g., whisper-1), and validate via Test model after clicking Save settings.",
      },
    ],
  },
];
