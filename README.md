# JobTrack – Smart Job Application Management System

> **Main Objective:** *Find jobs anywhere, manage all applications in one place.*

JobTrack is a modern, full-stack web application designed specifically for **students, freshers, and job seekers** to organize, track, and optimize all their job applications across multiple hiring platforms like **Naukri, LinkedIn, Indeed, and direct company career portals**.

---

## 1. Problem Statement

Students and freshers actively seeking jobs face several operational challenges:
- **Scattered Job Applications:** Opportunities are applied to across multiple disjoint platforms (LinkedIn, Naukri, Indeed, Wellfound, campus placement drives, and company websites).
- **Forgotten Deadlines & Details:** Job seekers easily lose track of interview dates, company requirements, job IDs, compensation details, and test links.
- **Lack of Follow-Up Discipline:** Recruiter response rates drop drastically when applicants fail to send timely follow-up emails after 5–7 days.
- **Untracked Resume Performance:** Candidates submit generic resumes without tracking which resume version (e.g., *Frontend Specialist* vs *Full-Stack MERN*) yields the highest interview callback rate.

---

## 2. Proposed Solution

**JobTrack** provides a centralized, smart management dashboard that acts as a single source of truth for your entire job hunt:
1. **Centralized Application Tracking:** Save and categorize jobs with rich metadata (role, company, platform, status, salary, and notes).
2. **Visual Kanban & Table Views:** Drag and transition applications seamlessly across stages (*Wishlist &rarr; Applied &rarr; In Review &rarr; Interview &rarr; Offer &rarr; Rejected*).
3. **Company Database:** Directory of prospective employers, website links, career pages, and recruiter contacts.
4. **Interview Scheduler & Calendar:** Keep track of interview rounds, meeting links (Google Meet, Zoom, MS Teams), prep checklists, and 1-click Google Calendar syncing.
5. **Resume Version Tracker:** Analyze conversion rates (Applications &rarr; Interviews &rarr; Offers) per resume version.
6. **Smart Follow-Up Reminders & Email Templates:** Automated reminder alerts and 1-click ready-to-send email templates (post-application, thank-you notes, status inquiries, offer acceptance).
7. **Actionable Analytics (Recharts):** In-depth visual charts for status distribution, platform efficacy, recruitment funnels, and monthly trends.
8. **Academic / Teacher Pitch Mode:** Built-in presentation deck explaining the problem, solution, architecture, and future scope for university viva and project evaluations.

---

## 3. Technology Stack

| Layer | Technologies Used | Description |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite | Modular component architecture, hooks, and lightning-fast HMR |
| **Styling** | Tailwind CSS, Lucide Icons | Responsive modern UI with clean aesthetic design tokens |
| **Data Visualization** | Recharts | Interactive Donut, Funnel, Bar, and Area charts |
| **Backend** | Node.js, Express.js | Modular RESTful API architecture (controllers, routes, middleware) |
| **Database** | MongoDB (Mongoose) + Fallback Store | MongoDB schemas with resilient embedded file store fallback |
| **Concurrently** | Concurrently CLI | 1-command simultaneous startup for frontend and backend |

---

## 4. Key Features Walkthrough

### 📊 1. Central Dashboard
- **5 High-Level Stat Cards:** Total Applications, In Review / Screened, Interviews Scheduled, Job Offers, and Rejections.
- **Upcoming Interviews Widget:** Live countdown for upcoming interview rounds with direct **"Join Meeting"** links.
- **Recent Applications Quick-Table:** View and update application statuses directly from the dashboard.
- **Visual Snapshots:** Embedded Recharts Donut Chart and Platform Distribution Bar Chart.

### 📋 2. Job Application Management (Kanban & Table)
- **Interactive Drag-and-Drop Kanban Board:** Drag and drop application cards directly across stages (*Wishlist &rarr; Applied &rarr; Screening / OA &rarr; Interviewing &rarr; Offer &rarr; Rejected*).
- **Simplify Copilot – 1-Click Job Clipper:** Paste any job posting URL or job description to automatically parse company, role, location, salary, and tags, and save it in 1 second.
- **Gmail & Recruiter Inbox Status Sync:** Scan recruiter emails (interview invites, coding tests, offer letters, rejections) and update the application pipeline with 1 click.
- **CSV & Spreadsheet Bulk Import:** Migrate existing job search spreadsheets from Excel, Google Sheets, or Simplify CSV files directly into JobTrack.
- **Tags & Category Filters:** Categorize applications with tags like `#NewGrad`, `#Remote`, `#Summer2025`, `#Fintech`, `#Faang`.
- **Days Elapsed Indicator:** Real-time indicator showing how many days have passed since applying (e.g. `2d ago`, `3w ago`).
- **Cover Letter & Portfolio Hub:** Save the exact cover letter and work sample links submitted for each company.
- **List / Table View:** Sortable and filterable by company, title, location, platform, and date.
- **Export to CSV:** 1-click download of all application records for offline documentation.
- **Detailed Application Modal:** Timeline history tracking every stage change, recruiter contact info, and notes.

### 🏢 3. Company Database & Directory
- Store company names, official websites, career portal URLs, and headquarter locations.
- Keep track of recruiter/HR contact details (name, email, phone).
- View company ratings and total active applications submitted to each company.

### 📅 4. Interview Calendar & Scheduler
- Schedule interview rounds (Online Assessment, Technical Round 1, System Design, HR / Culture Fit).
- Record virtual interview platforms (Google Meet, Zoom, MS Teams, In-Person).
- **1-Click Add to Google Calendar:** Automatically formats and opens Google Calendar with event details and meeting links.
- Preparation notes checklist and post-interview feedback logs.

### 📄 5. Resume Version Tracker
- Store role-tailored resume versions (e.g. `FullStack_Node_React_v3.pdf`, `Frontend_Specialist.pdf`, `Fresher_Campus.pdf`).
- Automated conversion metric tracking: **Applications &rarr; Interviews &rarr; Offers & Callback Rate %**.
- Target roles and highlighted technical skill tags for ATS optimization.

### 🔔 6. Follow-up Reminders & Email Templates
- Due-date tracking for recruiter follow-ups and upcoming interviews.
- Priority indicators (*High*, *Medium*, *Low*).
- **Ready-to-Use Email Templates Library:**
  - *Post-Application Follow-Up* (polite inquiry 5-7 days after applying).
  - *Thank You Note* (within 24 hours of completing an interview).
  - *Status Inquiry* (when decision date has passed).
  - *Formal Offer Acceptance* (professional acceptance letter).
  - 1-click **"Copy to Clipboard"** for instant pasting.

### 📈 7. Success Rate & Progress Analytics
- **Application Conversion Funnel:** Visual progression from submission to final job offer.
- **Status Distribution:** Donut chart breakdown of active vs completed applications.
- **Platform Efficacy Comparison:** Compares LinkedIn vs Naukri vs Indeed vs Company Websites for interview callback success.
- **Monthly Activity Trends:** Area chart tracking application volume and interview loops over time.
- **Smart Recommendations:** Data-driven tips to improve job search conversion.

### 🎓 8. Teacher Pitch & Presentation Guide
- Dedicated **"Project Pitch"** modal displaying:
  - Concise academic explanation for professors and viva evaluators.
  - Advantages & limitations.
  - Future scope breakdown.

### ✨ 9. AI Career Assistant (Future Scope Preview)
- **ATS Resume Matcher:** Compares resume skills against any target job description and outputs an ATS compatibility score, matched skills, and missing keywords.
- **AI Interview Prep Assistant:** Curated technical & behavioral interview questions with STAR method answer tips.

---

## 5. Short Explanation for Your Teacher / Evaluator

> *"JobTrack is a smart job application management system that helps students and freshers organize job applications from different platforms like Naukri, LinkedIn, and Indeed. It allows users to save company details, track application status, manage interviews, receive reminders, and analyze their job-search progress through one centralized dashboard."*

---

## 6. Project Architecture

```
Job Track/
├── package.json                 # Root script runner (concurrently)
├── README.md                    # Project documentation
├── server/                      # Node.js + Express backend
│   ├── package.json
│   ├── .env                     # Server environment variables
│   ├── data/
│   │   └── jobtrack_db.json     # Persistent storage store
│   └── src/
│       ├── server.js            # Express app entry & API routes
│       ├── config/
│       │   └── db.js            # MongoDB Mongoose connection manager
│       ├── models/              # Mongoose schemas
│       │   ├── Job.js
│       │   ├── Company.js
│       │   ├── Interview.js
│       │   ├── Resume.js
│       │   └── Reminder.js
│       ├── controllers/         # Business logic
│       ├── routes/              # Express REST endpoints
│       └── data/                # Initial realistic seed data
└── client/                      # React 18 + Vite frontend
    ├── package.json
    ├── vite.config.js           # Vite proxy config
    ├── tailwind.config.js       # Tailwind design tokens
    ├── index.html
    └── src/
        ├── App.jsx              # Main application orchestrator
        ├── index.css            # Tailwind & global styles
        ├── services/api.js      # Unified REST API client
        └── components/          # Reusable UI components
            ├── Navbar.jsx
            ├── DashboardTab.jsx
            ├── JobsTab.jsx
            ├── JobModal.jsx
            ├── JobDetailModal.jsx
            ├── CompaniesTab.jsx
            ├── CompanyModal.jsx
            ├── InterviewsTab.jsx
            ├── InterviewModal.jsx
            ├── ResumeTab.jsx
            ├── ResumeModal.jsx
            ├── RemindersTab.jsx
            ├── ReminderModal.jsx
            ├── AnalyticsTab.jsx
            ├── TeacherPresentationModal.jsx
            └── AIAssistantModal.jsx
```

---

## 7. Installation & Quick Start Guide

### Prerequisites
- **Node.js** (v18.x or newer installed)
- **npm** (v9.x or newer)
- *(Optional)* **MongoDB** (If MongoDB is running locally or configured via Atlas `MONGODB_URI`, JobTrack connects to it automatically; otherwise, it seamlessly utilizes the built-in persistent storage engine).

### 🚀 Running the Project

1. Open a terminal in the project directory (`Job Track`):
```bash
cd "c:\Users\admin\Desktop\Job Track"
```

2. Start both the Backend Server and Frontend simultaneously:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:5173
```
- **Frontend URL:** `http://localhost:5173`
- **Backend API URL:** `http://localhost:5000`
- **API Health & DB Status:** `http://localhost:5000/api/status`

---

## 8. REST API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/status` | GET | System health check and active Database status |
| `/api/jobs` | GET | List applications (supports `?status=`, `?platform=`, `?search=`, `?sort=`) |
| `/api/jobs` | POST | Create a new job application |
| `/api/jobs/bulk-import` | POST | Bulk import applications from CSV / Spreadsheet migration |
| `/api/jobs/:id` | GET | Get single application with full history |
| `/api/jobs/:id` | PUT | Update application details or stage |
| `/api/jobs/:id` | DELETE | Delete an application |
| `/api/companies` | GET, POST | Manage company directory |
| `/api/companies/:id` | PUT, DELETE | Update or remove company entry |
| `/api/interviews` | GET, POST | Manage interview schedules |
| `/api/interviews/:id` | PUT, DELETE | Update interview details or status |
| `/api/resumes` | GET, POST | Track resume versions and conversion rates |
| `/api/resumes/:id` | PUT, DELETE | Update or delete resume versions |
| `/api/reminders` | GET, POST | Manage follow-up reminder alerts |
| `/api/reminders/templates` | GET | Fetch ready-made recruiter email templates |
| `/api/analytics` | GET | Retrieve aggregated KPIs, charts, and funnel statistics |
| `/api/analytics/reset-seed` | POST | Reset demo data to initial realistic sample records |

---

## 9. Advantages & Future Scope

### Advantages
- **Organized Application Pipeline:** Eliminates spreadsheet clutter and lost job opportunities.
- **Prevents Missed Deadlines:** Timely alerts for assessments, interviews, and follow-ups.
- **Data-Driven Strategy:** Reveals which job portal and resume version yields real callbacks.
- **Zero-Friction Grading & Setup:** Automatically runs without complex external database setup.

### Future Scope
- **AI-Based Resume Analysis:** Real-time deep ATS parsing using Google Gemini API.
- **Job Portal Integrations:** Browser extension to 1-click import job posts from LinkedIn and Naukri.
- **Automated Email Reminders:** Scheduled morning digest emails via SendGrid / Nodemailer.
- **AI Mock Interview Coach:** Real-time audio/video conversational interview simulation.
- **Mobile Application:** Cross-platform React Native app for iOS and Android.

---

*Developed with ❤️ for Students and Job Seekers.*
