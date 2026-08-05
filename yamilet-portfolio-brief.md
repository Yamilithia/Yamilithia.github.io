# Yamilet Cruz (Yamilithia) — Portfolio Site Brief

Build spec for Claude Code. Site: personal portfolio for a cybersecurity engineer
(threat intelligence, vulnerability management), 5 years experience.

## Tech stack
- **Jekyll** (native GitHub Pages support, no build tooling needed)
- Repo name: `Yamilithia.github.io` (must match exactly for GitHub Pages)
- Language: English only
- Deploy: push to `main`, GitHub Pages builds automatically

## Repo structure
```
Yamilithia.github.io/
├── _config.yml
├── _posts/
├── _projects/
│   ├── vulnerability-management-program.md
│   ├── cybersecurity-awareness-program.md
│   └── threat-intelligence-program.md
├── about.md
├── contact.md
├── projects.md
├── blog.md
├── index.md
└── assets/{css,img}/
```

## Voice
Polished structure + confident/personal writing voice + technical restraint in the
projects section (let the metrics speak, minimal decoration).

---

## Content

### About
**Hook:**
> I turn chaos into control — unpatched systems into policies, blind spots into
> visibility, silence into metrics executives actually read.

**Story:**
> I never felt like I truly belonged anywhere until I found technology. It became
> part of me — my place, my people. It gave me direction at a young age, and
> everything I've built since has come from that same drive: to understand systems
> deeply enough to protect them.

**Certifications:** CompTIA Security+, CTIA (EC-Council), Information Security
Technologist (ITLA)

**Skills, grouped:**
- Threat Intelligence: KQL threat hunting, detection engineering, analytics rule
  creation, multi-source log analysis (20+ appliances)
- Vulnerability Management: program design, EOL software discovery,
  scanner/agent deployment, executive reporting
- Security Culture: awareness program design, phishing simulation, behavior-change
  metrics

### Projects (3 case studies)

**1. Vulnerability Management Program (built from scratch)**
- Problem: no formal VM program; unpatched and EOL software creating unmanaged risk
- Action: designed and implemented VM policies, deployed internal scanners and
  agents, discovered EOL software across infrastructure, built executive-facing
  metrics dashboards
- Impact: reduced vulnerabilities by 90%+ in the first year

**2. Cybersecurity Awareness Program (built from scratch)**
- Problem: low security awareness; phishing simulation click rate over 10%
- Action: designed and launched an org-wide awareness program with new reporting
  mechanics
- Impact: click rate dropped from 10%+ to under 0.6%; reporting rate rose from 0%
  to 92%

**3. Threat Intelligence & Detection Engineering Program (built from scratch)**
- Problem: no internal threat hunting or detection engineering capability
- Action: built KQL-based hunting workflows, authored detection/analytics rules,
  deployed an agent for continuous hunting across 20+ security log sources
- Impact: enterprise-wide threat hunting coverage across the full security stack

*Note: sanitize org name, internal hostnames/IPs, and non-open-source tool names
when expanding these into full case-study pages.*

### Blog — starter topics
1. From 10% to 0.6%: rebuilding a phishing awareness program that actually works
2. Reducing vulnerabilities by 90%: what actually moved the needle
3. Hunting with KQL: writing detection rules that don't drown you in noise
4. Finding EOL software before it finds you
5. Metrics executives actually read: translating security work into business
   language
6. Building this portfolio: a security engineer's first steps into dev with
   Claude Code

### Contact
Form fields: name, email, subject/topic, message.
Backend: Formspree (free tier, works with static GitHub Pages, no server needed).

---

## Brand system

### Colors
| Role | Hex | Use |
|---|---|---|
| Page background | `#FFFFFF` | Base |
| Text primary | `#2C2C2A` | Body copy, headings |
| Text secondary | `#5F5E5A` | Supporting text, captions |
| Accent — magenta mid | `#D4537E` | Links, buttons, highlights |
| Accent — magenta dark | `#993556` | Hover states |
| Accent — magenta tint | `#FBEAF0` | Badge/tag backgrounds |
| Accent — teal mid | `#1D9E75` | Tags, secondary CTAs, icons |
| Accent — teal dark | `#0F6E56` | Hover states |
| Accent — teal tint | `#E1F5EE` | Badge/tag backgrounds |
| Borders | `#E5E3DD` | Dividers, card outlines |

### Typography
- Font: **Inter** (Google Fonts)
- Headings: weight 500-600
- Body: weight 400, line-height 1.6-1.7

### UI principles
- Light mode default
- Flat surfaces, no gradients or heavy shadows — subtle borders only
- Magenta = one primary action per view (don't overuse)
- Teal = secondary/tag elements only

## Build order
1. Scaffold Jekyll site + nav (Home / About / Projects / Blog / Contact)
2. Apply brand system (colors, typography, layout)
3. About + Contact pages (static content above)
4. Projects collection (3 entries above, template for future additions)
5. Blog (first post: "Building this portfolio")
6. Polish: responsive check, meta tags, favicon
