# Mango Stack AI
# V1 Website Build Brief

---

# 1. PROJECT GOAL

Build a premium, modern, international-facing company website for Mango Stack AI.

The website should:
- build trust with foreign clients
- generate leads
- showcase services and solutions
- collect career applications
- look modern and premium
- feel like a real technology partner company

This is NOT a complex SaaS platform.

This is Version 1.

Focus on:
- frontend quality
- credibility
- lead generation
- responsiveness
- SEO basics
- clean UI/UX

DO NOT overengineer.

---

# 2. TECH STACK

## Frontend
- Next.js (latest App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui
- Lucide Icons

## Backend / Database
- Supabase

## Hosting
- Vercel

## Forms & Email
- Resend
- Supabase Storage

## Scheduling
- Calendly Embed

---

# 3. DESIGN DIRECTION

## Style
Modern SaaS + Enterprise feel.

Inspired by:
- Stripe
- Vercel
- Linear
- Notion

---

## Theme
- Dark premium UI
- Deep black/navy background
- Green and yellow gradient accents inspired by Mango Stack AI logo
- Minimal but elegant animations
- Large clean sections
- Premium spacing
- Smooth hover effects

---

## Avoid
- flashy crypto style
- excessive animations
- cluttered layouts
- stock-looking agency design
- forced AI visuals

---

# 4. WEBSITE STRUCTURE

# NAVBAR

Left:
- Logo

Center:
- Home
- Services
- Solutions
- Case Studies
- Careers
- About
- Contact

Right:
- “Book Discovery Call” CTA button

Sticky navbar.
Smooth scrolling.
Responsive mobile menu.

---

# PAGE 1 — HOMEPAGE

URL:
/

Purpose:
- establish credibility
- explain services
- generate leads

---

## Sections

### 1. Hero Section

Headline:
“Your Complete Technology Partner”

Subheadline:
“We help startups and businesses build, automate, scale, and maintain their digital infrastructure.”

Buttons:
- Book Discovery Call
- Explore Services

Right side visual:
- modern dashboard visuals
- abstract infrastructure graphics
- floating cards

---

### 2. Trust Bar

Small capability badges:
- AI Automation
- SaaS Development
- Dedicated Teams
- Cloud Infrastructure
- Mobile Apps

---

### 3. Services Overview

Animated service cards:
- Product Engineering
- AI & Automation
- Cloud & Infrastructure
- Dedicated Teams
- Growth & Marketing

Each card:
→ links to service detail page.

---

### 4. How We Work

Timeline section:
1. Discovery
2. Planning
3. Build
4. Testing
5. Launch
6. Support

---

### 5. Featured Solutions

Cards:
- Startup MVP Launch
- AI Customer Support
- Business Automation
- Dedicated Engineering Team

---

### 6. Case Study Preview

3 showcase cards.
Can use conceptual/demo projects initially.

---

### 7. Why Choose Us

Feature blocks:
- End-to-End Ownership
- Fast Execution
- Flexible Scaling
- AI-Ready Systems
- Global Collaboration

---

### 8. Final CTA

Buttons:
- Book Discovery Call
- Contact Our Team

---

# PAGE 2 — SERVICES

URL:
/services

Service groups:

## Product Engineering
- websites
- web apps
- SaaS
- mobile apps

## AI & Automation
- AI assistants
- workflow automation
- CRM automation

## Cloud & Infrastructure
- hosting
- deployment
- database management
- DevOps

## Dedicated Teams
- engineers
- designers
- DevOps
- QA

## Growth & Marketing
- SEO
- landing pages
- analytics

Each section:
- overview
- technologies
- CTA button

---

# PAGE 3 — SOLUTIONS

URL:
/solutions

Business-oriented solutions.

Examples:
- MVP Launch Package
- AI Customer Support System
- Startup Infrastructure Setup
- Automation Suite
- Dedicated Engineering Teams

Each solution:
- problem
- solution
- process
- CTA

---

# PAGE 4 — CASE STUDIES

URL:
/case-studies

Grid layout.

Each case study:
- project image
- problem
- solution
- technologies
- outcomes

Can initially use demo/concept projects.

---

# PAGE 5 — CAREERS

URL:
/careers

Purpose:
Build talent network.

---

## Careers Form Fields

### Personal Info
- Full Name
- Email
- Phone
- Country
- LinkedIn
- Portfolio/GitHub

### Professional Info
- Role
- Experience
- Skills
- Current Employment Status
- Available Hours
- Work Preference

### Resume Upload
- PDF/DOCX

### Additional Notes

Submit button:
“Join Talent Network”

---

## Careers Backend

Store in Supabase.

Create table:
career_applications

Fields:
- id
- full_name
- email
- role
- skills
- resume_url
- experience
- availability
- created_at

---

# PAGE 6 — CONTACT

URL:
/contact

IMPORTANT PAGE.
Must feel premium.

---

## Sections

### Hero
“Let’s Build Something Exceptional”

---

### Business Contact Cards

- hello@mangostackai.com
- sales@mangostackai.com
- careers@mangostackai.com
- support@mangostackai.com

Each card:
- icon
- copy button
- click-to-email

---

### Smart Contact Form

Fields:
- Name
- Company
- Email
- Industry
- Project Type
- Timeline
- Budget Range
- Project Details
- Preferred Communication Method

Upload:
- project briefs
- PDFs
- screenshots

Submit CTA:
“Discuss Your Project”

---

### Meeting Scheduler

Embed Calendly.

---

## Contact Backend

Store in Supabase.

Table:
contact_leads

Fields:
- id
- name
- email
- company
- service_interest
- budget
- project_details
- created_at

---

# PAGE 7 — ABOUT

URL:
/about

Sections:
- company story
- mission
- vision
- operational philosophy
- future vision

Keep modern and professional.

---

# 5. SEO REQUIREMENTS

Basic SEO only.

Must include:
- proper page titles
- meta descriptions
- semantic headings
- fast loading
- clean URLs
- responsive design
- Open Graph tags

Target keywords naturally:
- AI Solutions Company
- Software Development Partner
- Dedicated Engineering Team
- Startup Technology Partner
- SaaS Development
- AI Automation Services
- Offshore Development Team

---

# 6. PERFORMANCE REQUIREMENTS

- Fully responsive
- Mobile optimized
- Fast loading
- Lighthouse score above 85+
- Optimized images
- Smooth animations

---

# 7. IMPORTANT DEVELOPMENT NOTES

DO:
- keep code modular
- use reusable components
- use clean spacing
- focus heavily on visual quality
- prioritize responsiveness
- prioritize trust-building design

DO NOT:
- overengineer backend
- build admin dashboard yet
- build client portal yet
- add unnecessary complexity
- use too many animations

---

# 8. FINAL OBJECTIVE

The website should make clients feel:

> “These people can professionally handle our technology operations.”

The website should feel:
- premium
- modern
- structured
- trustworthy
- scalable
- globally capable

This V1 should be optimized for:
- sales pitches
- lead generation
- credibility
- outreach
- business growth
