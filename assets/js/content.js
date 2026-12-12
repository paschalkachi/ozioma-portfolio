/* Single source of content for the static site. Edit text, links, samples and testimonials here. */
const IMAGE_URLS = {
  "01-springer-internship-certificate.jpg": "https://oziomaudoette.lovable.app/__l5e/assets-v1/937aa3e3-2fc0-4955-af41-db423bc85696/01-springer-internship-certificate.jpg",
  "02-alx-virtual-assistant.jpg": "https://oziomaudoette.lovable.app/__l5e/assets-v1/751af4ae-d5b0-41d0-9f2f-d1ae47f3f674/02-alx-virtual-assistant.jpg",
  "03-alx-ai-training.jpg": "https://oziomaudoette.lovable.app/__l5e/assets-v1/9981b07f-9c83-4dd3-96aa-ab7ab2990b79/03-alx-ai-training.jpg",
  "04-alison-fundamentals-of-hr.jpeg": "https://oziomaudoette.lovable.app/__l5e/assets-v1/4773ff33-2c92-4edc-ae26-215ca1ad8d5a/04-alison-fundamentals-of-hr.jpeg",
  "05-young-africa-innovates.jpg": "https://oziomaudoette.lovable.app/__l5e/assets-v1/74d9b3c6-efd7-4f82-bb24-66b08eecc677/05-young-africa-innovates.jpg",
  "candidate-screening-tracker.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/05996453-7489-40c9-96a9-806dc188fbba/candidate-screening-tracker.png",
  "client-job-tracker.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/534a5de0-f2bf-45a3-bdf9-13f9a2f99067/client-job-tracker.png",
  "financial-advisory-leads.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/d16e47d9-2a4e-4efd-bfa5-6cf7ca3ea707/financial-advisory-leads.png",
  "hiring-compliance-tracker.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/778e6ce0-f359-488c-89c8-6dcf7c69fb30/hiring-compliance-tracker.png",
  "intern-attendance-tracker.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/e52a79a6-9c19-4ce3-89a4-9b155bbd91e2/intern-attendance-tracker.png",
  "interview-invitation-email.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/8675c29b-73ff-4d7b-9939-b7df28cc198c/interview-invitation-email.png",
  "mfon-linkedin-recommendation.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/9748c15c-c9f0-4192-9f47-d999df15ff3d/mfon-linkedin-recommendation.png",
  "ozioma-portrait.jpg": "https://oziomaudoette.lovable.app/__l5e/assets-v1/6d366da8-ec80-46c1-a323-6814010e5159/ozioma-portrait.jpg",
  "promotion-announcement-email.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/4af3f7f1-ae64-4410-9368-61bc446fa67d/promotion-announcement-email.png",
  "raci-matrix.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/b2795884-a53a-4e21-9dcb-4ddafeb716b4/raci-matrix.png",
  "advisory-leads.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/c6864ae2-f8ba-4d63-9faa-766ab9d7a4a9/advisory-leads.png",
  "candidate-screening.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/90644338-9e2d-4880-a871-d1414e62a7a7/candidate-screening.png",
  "compliance-tracker.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/612bab7c-3b84-46fc-937a-f263d541c7d3/compliance-tracker.png",
  "intern-attendance.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/3e82834b-6d1d-4b24-9d0e-48500fd3862f/intern-attendance.png",
  "interview-invitation.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/43877218-ba2a-4107-97b9-50898ce05228/interview-invitation.png",
  "interview-schedule.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/57c61988-b0ff-417f-803b-b74d0a229167/interview-schedule.png",
  "mfon-recommendation.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/46ca5c98-e242-461d-8d3a-71f266e68b7d/mfon-recommendation.png",
  "portrait.jpg": "https://oziomaudoette.lovable.app/__l5e/assets-v1/abcd801f-16de-4492-bee2-de4af39588c8/portrait.jpg",
  "promotion-email.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/50659c2a-f5be-4ea6-99c0-347d8ab3ae91/promotion-email.png",
  "springer-letter.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/f23dbbc9-d2ca-4ced-9eb7-35ae6fe1ff4d/springer-letter.png",
  "urgent-hiring-sop.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/18074a72-86b1-4be9-a792-ff9cfe23709a/urgent-hiring-sop.png",
  "springer-capital-letter.png": "https://oziomaudoette.lovable.app/__l5e/assets-v1/8f5ee060-cf64-4c3f-ba75-fbf2e72926b7/springer-capital-letter.png"
};

/* Images load from the Lovable project by default. To use your own file, put it in assets/img/
   and add a line to IMAGE_OVERRIDES, for example:  "raci-matrix.png": "assets/img/raci-matrix.png" */
const IMAGE_OVERRIDES = { "portrait.jpg": "assets/img/portrait.jpg"};
function imageSrc(name) {
  return IMAGE_OVERRIDES[name] || IMAGE_URLS[name] || ("assets/img/" + name);
}
const CONTENT = {
  config: {
    siteOrigin: "https://oziomaudoette.lovable.app",
    // Your Supabase Edge Function URL (see supabase/functions/work-explanation). Leave empty to hide the AI explanation form.
    aiEndpoint: "",
    ga4MeasurementId: "", // Google Analytics is off. Add your G-... ID here to turn it on again.
  },
  links: {
    booking: "https://calendly.com/oziomaudoette/15min",
    cvDownload: "https://drive.google.com/uc?export=download&id=1qOOMomndwxpn3EeqVufs0qlLClRaeZy1",
    cvView: "https://drive.google.com/file/d/1qOOMomndwxpn3EeqVufs0qlLClRaeZy1/view?usp=sharing",
    linkedin: "https://www.linkedin.com/in/oziomaudoette/",
    email: "oziomaudoette@gmail.com",
    mailto: "mailto:oziomaudoette@gmail.com?subject=Enquiry%20from%20your%20portfolio",
    whatsapp: "https://wa.me/2348168690722?text=Hello%20Ozioma%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20support%20for%20my%20business.",
  },
  stats: [
    { value: 1000, suffix: "+", label: "Candidates screened and interviewed" },
    { value: 200, suffix: "+", label: "Roles closed" },
    { value: 4, suffix: "", label: "Time zones served: Singapore, Philippines, USA, India" },
    { value: 3, suffix: "+", label: "Years in HR and recruitment" },
    { value: 2300, suffix: "+", label: "LinkedIn followers" },
  ],
  problems: {
    heading: "Hiring and admin are eating your week?",
    closing: "That is the work I take off your plate.",
    items: [
      { icon: "users", title: "Hiring feels messy", text: "CVs, follow-ups and scheduling pile up." },
      { icon: "folder-kanban", title: "People processes are scattered", text: "Onboarding, records and trackers live in too many places." },
      { icon: "clock", title: "No time for admin", text: "Emails, calendars and documents stop you doing the real work." },
    ],
  },
  services: {
    heading: "Support that takes work off your plate",
    intro: "Hiring, employee administration and everyday tasks can quickly compete for your time. I provide practical remote support that fits your existing team and tools, bringing order to the work while keeping you informed.",
    pricing: "Custom quote after a free 15-minute intro call",
    items: [
      { icon: "users", title: "Recruitment Support", bestFor: "Teams hiring now", intro: "When applications and follow-ups pile up, I help keep your hiring process moving. I source and screen candidates, coordinate interviews and maintain a clear pipeline, so your team can focus on assessing the right people rather than chasing CVs and schedules.", bullets: ["Candidate sourcing and talent research", "CV screening and shortlisting", "Interview scheduling and coordination", "Candidate communication and follow-ups", "Recruitment pipeline and ATS administration", "Recruitment reporting support"] },
      { icon: "folder", title: "HR Admin & Onboarding", bestFor: "Growing teams without an HR function", intro: "As your team grows, scattered records and inconsistent handovers make people management harder. I support onboarding, employee documentation and routine HR coordination, helping you keep information organised and give new hires a clearer start.", bullets: ["Onboarding and offboarding support", "HR documentation and records", "Employee data management", "Training coordination", "Performance management support", "HR process documentation"] },
      { icon: "calendar", title: "Virtual Assistant Support", bestFor: "Founders short on time · Add-on support", intro: "If everyday admin keeps pulling you away from your priorities, I can handle the details alongside your HR and recruitment needs. From email and calendars to documents, research and spreadsheets, I help keep your working day organised and important tasks followed up.", bullets: ["Email and calendar management", "Meeting coordination", "Data entry and spreadsheets", "Document preparation", "Online research", "Google Workspace and Microsoft Office support"] },
    ],
  },
  process: [
    { title: "Message or book a call", text: "Tell me where hiring, HR or daily admin needs support." },
    { title: "Define what to hand over", text: "We agree on priorities, scope and the tools you already use." },
    { title: "Organise and start", text: "I set up the process, trackers and communication needed for the work." },
    { title: "Stay informed", text: "You get clear communication and reliable follow-through." },
  ],
  caseStudies: [
    { id: "urgent-hiring", title: "Urgent Hiring SOP & RACI", problem: "Urgent roles had no standard process, so ownership and approvals were unclear.", action: "Designed and documented a full SOP for very high-priority and urgent hiring with a RACI matrix, swimlane flowchart and step-by-step process, defining who is responsible, accountable, consulted and informed at each stage.", result: "One documented process for urgent hiring, with every owner and approver clearly defined.", images: ["raci-matrix.png", "urgent-hiring-sop.png"] },
    { id: "application-intake", title: "Application Intake System", problem: "Applications piled up in the inbox, making it hard to match each candidate to a role and download their CV.", action: "Created a Google Form linked in every job description. Applicants submit their details and upload their CV in one place, with responses landing in a sheet organised by candidate and role.", result: "Every application in one place, easy to sort by role, with CVs ready to download and candidate details already in the sheet.", images: [] },
    { id: "candidate-screening", title: "Candidate Screening & Interview Scheduling", problem: "A high volume of Sales Merchandiser applicants needed to be contacted, screened and scheduled.", action: "Kept a call-by-call screening log of applicant interest and availability, then built an interview schedule with locations and time slots. Personal details are anonymised.", result: "Over 30 candidates contacted and shortlisted.", images: ["candidate-screening.png", "interview-schedule.png"] },
    { id: "hiring-compliance", title: "Hiring Compliance Tracker", problem: "Hiring could move forward before approvals, job descriptions and interview panels were confirmed.", action: "Built a tracker confirming approvals, job descriptions and interview panels before hiring moves forward, and ran audits that identified gaps and recommended corrective actions.", result: "Process gaps identified and corrective actions recommended to keep operations aligned with internal policy standards.", images: ["compliance-tracker.png"] },
  ],
  workCategories: ["HR Policies & Processes", "HR Templates", "Recruitment & Operations", "Job Application Campaigns"],
  workSamples: [
    { id: "urgent-hiring-sop", image: "urgent-hiring-sop.png", category: "HR Policies & Processes", title: "Urgent Hiring SOP: Fast, Compliant Recruitment Framework", description: "A standardised process for filling critical roles quickly without cutting corners on quality or compliance." },
    { id: "raci-matrix", image: "raci-matrix.png", category: "HR Policies & Processes", title: "RACI Matrix for High-Priority Hiring", description: "Clear ownership of every hiring step, from request to offer approval." },
    { id: "compliance-tracker", image: "compliance-tracker.png", category: "HR Policies & Processes", title: "Urgent Hiring Deliverables & Compliance Tracker", description: "An Excel tracker that checks approvals, JDs, and interview panels are in place before hiring moves forward." },
    { id: "interview-invite", image: "interview-invitation.png", category: "HR Templates", title: "Candidate Interview Invitation Email", description: "A ready-to-send template with date, time, mode, and confirmation request." },
    { id: "promotion-email", image: "promotion-email.png", category: "HR Templates", title: "Employee Promotion Announcement Email", description: "A warm, professional template that recognises performance and confirms the new role." },
    { id: "screening-tracker", image: "candidate-screening.png", category: "Recruitment & Operations", title: "Candidate Screening Tracker: Sales Merchandiser Hiring", description: "A call-by-call log of applicant interest and availability for faster shortlisting." },
    { id: "interview-schedule", image: "interview-schedule.png", category: "Recruitment & Operations", title: "Candidate Screening Tracker: Interview Schedule — Sales Merchandiser Hiring", description: "The second view of the screening tracker: an organised interview schedule recording candidate locations and allocated time slots, with personal details anonymised." },
    { id: "intern-tracker", image: "intern-attendance.png", category: "Recruitment & Operations", title: "Intern Attendance & Task Tracker", description: "A bi-weekly record of intern login times, tasks, and hours worked." },
    { id: "client-job-tracker", image: "client-job-tracker.png", category: "Job Application Campaigns", title: "Client Job Application Tracker: 100+ Roles Tracked", description: "A detailed sheet tracking roles, dates, platforms, salary ranges, and application status." },
  ],
  experience: {
    roles: [
      { title: "HR Assistant — Recruitment & HR Operations (Remote)", org: "TopTier Resources Nigeria Ltd", period: "2023–Present", summary: "Supported full-cycle recruitment across multiple time zones, with 1,000+ candidates screened and interviewed and 200+ roles closed.", bullets: ["Full-cycle recruitment: postings, sourcing, screening, interviews and offers.", "Onboarding and offboarding coordination.", "Confidential employee and applicant records.", "Payroll follow-ups, HR reports and first-line HR queries."] },
      { title: "HR Operations Intern (Remote)", org: "Springer Capital", period: "February 2026–May 2026", summary: "Designed an end-to-end urgent hiring SOP, including a RACI matrix and swimlane flowchart, from scratch.", bullets: ["Wrote an urgent-hiring SOP with RACI matrix and flowchart.", "Ran HR compliance audits and recommended fixes.", "Built onboarding checklists, trackers and recruitment SOPs.", "Managed job postings, screening and applicant pipelines."] },
      { title: "Job Application & Career Placement Specialist (Remote, Freelance)", org: "Orsentra Ltd", period: "", summary: "Targeted job application campaigns and recruiter follow-up.", bullets: ["Ran end-to-end job application campaigns for clients, submitting 100+ targeted applications per week.", "Secured up to 10 interviews per week with HR managers for a client through tailored applications and consistent recruiter follow-up.", "Helped the client land 2 job offers."] },
      { title: "Executive Assistant (Remote)", org: "Independent Consultant", period: "2021–2022", summary: "Kept senior management’s schedules, records and correspondence organised.", bullets: ["Scheduling, correspondence and document preparation.", "Confidential records, filing and reports."] },
    ],
    education: [
      { school: "University of Uyo", degree: "Master's in Public Relations and Marketing Communications", year: "In view" },
      { school: "University of Port Harcourt", degree: "B.A. Linguistics and Communication Studies", year: "2019" },
    ],
    development: ["Virtual Assistant training — ALX", "AI training — ALX", "Young Africa Innovates programme", "Fundamentals of HR — Alison"],
  },
  certificates: [
    { title: "Internship Certificate", issuer: "Springer Capital Investments LLC", note: "HR Operations Intern, February 2026–May 2026", image: "01-springer-internship-certificate.jpg", year: "2026" },
    { title: "Virtual Assistant Training", issuer: "ALX", note: "", image: "02-alx-virtual-assistant.jpg", year: "2022" },
    { title: "AI Training", issuer: "ALX", note: "", image: "03-alx-ai-training.jpg", year: "2024" },
    { title: "Fundamentals of HR", issuer: "Alison", note: "", image: "04-alison-fundamentals-of-hr.jpeg", year: "2024" },
    { title: "Young Africa Innovates Certificate", issuer: "UNICEF and Mastercard Foundation", note: "", image: "05-young-africa-innovates.jpg", year: "" },
  ],
  testimonials: [
    { quote: "I recommend Ozioma Udoette to founders and business owners looking for reliable support with their HR operations.", name: "Mfon", role: "Teammate · LinkedIn Recommendation", image: "mfon-recommendation.png", imageAlt: "Screenshot of Mfon's LinkedIn recommendation" },
    { quote: "Ozioma demonstrated good communication skills, attention to detail, and the ability to work independently while remaining collaborative with her team and supervisors.", name: "Isaac Andrew Rosenthal", role: "Managing Partner, Springer Capital Investments LLC", image: null, imageAlt: "" },
  ],
  faq: [
    { q: "How do we start?", a: "Book an intro call or message me on WhatsApp. I will ask what you need to hand over." },
    { q: "Can you work with my existing process?", a: "Yes. I provide support that complements your existing processes and tools." },
    { q: "What tools do you use?", a: "Google Workspace, Microsoft Office, Notion, Trello, ATS platforms and more." },
    { q: "How quickly do you reply?", a: "Within 24 hours (Monday to Friday)." },
    { q: "What are your working hours and time zone?", a: "Mon–Fri, 9am–5pm WAT, with flexibility to overlap with Asia and US time zones" },
    { q: "How much does it cost?", a: "Pricing depends on the scope of work and hours needed. After a free 15-minute intro call, I send you a clear quote." },
    { q: "How do you handle confidential information?", a: "I treat candidate, employee and business information as confidential and only access what is needed for the task." },
  ],
  toolStrip: ["Microsoft Word", "Excel", "Google Workspace", "LinkedIn Recruiter", "SourceWhale", "Vincere CRM", "ATS", "Notion", "Trello", "Canva", "Hubstaff"],
};