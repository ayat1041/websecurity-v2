# 🗺️ Web Security Workshop - Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     WEB SECURITY WORKSHOP                                │
│                   Educational Security Platform                          │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────────────────┐                    ┌──────────────────────┐
│   MAIN APPLICATION   │                    │    ATTACKER SITE     │
│    Port: 3000        │◄───────────────────┤    Port: 3002        │
│                      │   Cross-Origin     │                      │
│  ┌────────────────┐  │    Attacks         │  ┌────────────────┐  │
│  │   Dashboard    │  │                    │  │  Attack Menu   │  │
│  │  16 Vulns      │  │                    │  │  5 Exploits    │  │
│  └────────────────┘  │                    │  └────────────────┘  │
│                      │                    │                      │
│  Vulnerabilities:    │                    │  Attack Types:       │
│  1. XSS (3 types)    │                    │  1. CSRF Attack      │
│  2. Password Storage │                    │  2. Clickjacking     │
│  3. CSRF Protection  │◄───CSRF Attack─────┤  3. Tabnabbing       │
│  4. Session Hijack   │                    │  4. Phishing         │
│  5. MITM             │◄───Clickjack───────┤  5. Cookie Stealer   │
│  6. Privilege Esc.   │                    │                      │
│  7. SQL Injection    │◄───Tabnapping──────┤                      │
│  8. Stored XSS       │                    │                      │
│  9. Param Injection  │◄───XSS Payload─────┤                      │
│  10. Command Inject  │                    │                      │
│  11. File Upload     │                    └──────────────────────┘
│  12. RCE             │
│  13. API Exposure    │
│  14. Clickjacking    │              ┌──────────────────────┐
│  15. postMessage     │              │   DOCKER NETWORK     │
│  16. Tabnabbing      │              │  security-workshop   │
│                      │              │                      │
│  ┌────────────────┐  │              │  Bridge Network for  │
│  │   API Routes   │  │              │  Inter-Container     │
│  │  - /api/xss    │  │              │  Communication       │
│  │  - /api/csrf   │  │              └──────────────────────┘
│  │  - /api/login  │  │
│  └────────────────┘  │
└──────────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                         DATA FLOW EXAMPLES                               │
└─────────────────────────────────────────────────────────────────────────┘

1. XSS COOKIE THEFT
   ┌─────────┐         ┌─────────┐         ┌─────────┐
   │ Attacker│         │  Main   │         │ Cookie  │
   │ Injects │────────►│  App    │────────►│ Stealer │
   │ Payload │  XSS    │ Executes│  Sends  │ (3002)  │
   └─────────┘         └─────────┘ Cookies └─────────┘

2. CSRF ATTACK
   ┌─────────┐         ┌─────────┐         ┌─────────┐
   │  User   │  Visits │ Attacker│  Auto   │  Main   │
   │ Logged  │────────►│  Site   │────────►│  App    │
   │   In    │         │ (3002)  │ Submit  │ Transfer│
   └─────────┘         └─────────┘  Form   └─────────┘

3. CLICKJACKING
   ┌─────────┐         ┌─────────┐         ┌─────────┐
   │  User   │  Thinks │ Visible │ Actually│ Hidden  │
   │ Clicks  │────────►│  Button │────────►│ iFrame  │
   │         │ Wins $$ │  (Fake) │ Clicks  │  (3000) │
   └─────────┘         └─────────┘         └─────────┘

4. TABNABBING
   ┌─────────┐         ┌─────────┐         ┌─────────┐
   │  User   │  Opens  │ Attacker│ Changes │ Parent  │
   │ Clicks  │────────►│  Site   │────────►│   Tab   │
   │  Link   │ New Tab │ (3002)  │ opener  │ Phishing│
   └─────────┘         └─────────┘         └─────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                      PROJECT STRUCTURE                                   │
└─────────────────────────────────────────────────────────────────────────┘

web-security/
│
├── 📁 app/                          Main Application
│   ├── 📄 page.tsx                  Dashboard (16 cards)
│   ├── 📁 xss/                      XSS Demos
│   │   └── 📄 page.tsx              3 types: Reflected, Stored, DOM
│   ├── 📁 csrf/                     CSRF Demos
│   ├── 📁 sql-injection/            SQL Injection
│   ├── 📁 session-hijacking/        Session Security
│   └── ... (12 more vulnerabilities)
│
├── 📁 app/api/                      Backend APIs
│   ├── 📁 xss/comments/             Comment storage
│   ├── 📁 transfer/                 CSRF vulnerable
│   └── 📁 secure-transfer/          CSRF protected
│
├── 📁 attacker-site/                Malicious Simulator
│   ├── 📁 app/
│   │   ├── 📄 page.tsx              Attack menu
│   │   ├── 📁 csrf-attack/          Auto-submit form
│   │   ├── 📁 clickjacking/         Invisible iframe
│   │   ├── 📁 tabnabbing/           window.opener
│   │   ├── 📁 phishing/             Fake login
│   │   └── 📁 cookie-stealer/       XSS receiver
│   ├── 📄 Dockerfile                Container config
│   └── 📄 package.json              Dependencies
│
├── 🐳 docker-compose.yml            Production setup
├── 🐳 docker-compose.dev.yml        Development setup
├── 🐳 Dockerfile                    Main app container
├── 📄 start.sh                      Startup script
├── 📄 README.md                     Main docs
├── 📄 DOCKER.md                     Docker docs
└── 📄 PROJECT_SUMMARY.md            This overview


┌─────────────────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT OPTIONS                                    │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│     DOCKER      │     │   LOCAL DEV     │     │  START SCRIPT   │
│  (Recommended)  │     │   (Manual)      │     │  (Automated)    │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ docker-compose  │     │ Terminal 1:     │     │   ./start.sh    │
│ up --build      │     │ npm run dev     │     │                 │
│                 │     │                 │     │ Interactive     │
│ ✅ Isolated     │     │ Terminal 2:     │     │ menu guides     │
│ ✅ Easy setup   │     │ cd attacker-    │     │ you through     │
│ ✅ Production   │     │ site            │     │ setup           │
│    ready        │     │ npm run dev     │     │                 │
│                 │     │                 │     │ ✅ Flexible     │
│ Port 3000:      │     │ Port 3000:      │     │ ✅ Simple       │
│   Main app      │     │   Main app      │     │                 │
│ Port 3002:      │     │ Port 3002:      │     │ Chooses Docker  │
│   Attacker      │     │   Attacker      │     │ or Local        │
└─────────────────┘     └─────────────────┘     └─────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                    VULNERABILITY SHOWCASE                                │
└─────────────────────────────────────────────────────────────────────────┘

Each vulnerability page follows this pattern:

┌──────────────────────────────────────────────────────────────────────┐
│                         VULNERABILITY PAGE                            │
├─────────────────────────────┬────────────────────────────────────────┤
│    ❌ VULNERABLE CODE       │      ✅ SECURE CODE                    │
│    (Red Background)         │      (Green Background)                │
├─────────────────────────────┼────────────────────────────────────────┤
│ // ❌ DANGEROUS             │ // ✅ SAFE                             │
│ <div dangerouslySet         │ <div>{sanitize(input)}</div>           │
│   InnerHTML={{              │                                        │
│   __html: userInput         │ function sanitize(input) {             │
│ }} />                       │   return input                         │
│                             │     .replace(/</g, '&lt;')             │
│ // No sanitization          │     .replace(/>/g, '&gt;')             │
│ // XSS vulnerability        │ }                                      │
│ // Attacker can inject      │                                        │
│ // <script>steal()</script> │ // Input sanitization                  │
│                             │ // HTML entities escaped               │
│                             │ // XSS prevented                       │
├─────────────────────────────┼────────────────────────────────────────┤
│ [Try It! Input field]       │ [Try It! Input field]                  │
│                             │                                        │
│ Result: Script executes! 🚨 │ Result: Text displayed safely ✅       │
└─────────────────────────────┴────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                     WORKSHOP FLOW DIAGRAM                                │
└─────────────────────────────────────────────────────────────────────────┘

                         ┌─────────────┐
                         │   START     │
                         └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │ Introduction│
                         │ OWASP Top 10│
                         └──────┬──────┘
                                │
                    ┌───────────┴───────────┐
                    │                       │
             ┌──────▼──────┐         ┌──────▼──────┐
             │ XSS Demo    │         │ CSRF Demo   │
             │ (15 min)    │         │ (10 min)    │
             └──────┬──────┘         └──────┬──────┘
                    │                       │
                    └───────────┬───────────┘
                                │
                         ┌──────▼──────┐
                         │ SQL Inject  │
                         │ (10 min)    │
                         └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │ Session &   │
                         │ Auth        │
                         │ (10 min)    │
                         └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │ Advanced    │
                         │ Topics      │
                         │ (10 min)    │
                         └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │ Hands-on &  │
                         │ Q&A         │
                         │ (20 min)    │
                         └──────┬──────┘
                                │
                         ┌──────▼──────┐
                         │  COMPLETE   │
                         └─────────────┘


┌─────────────────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                                     │
└─────────────────────────────────────────────────────────────────────────┘

                    ╔═══════════════════════╗
                    ║   Application Layer   ║
                    ║  Input Validation     ║
                    ║  Output Encoding      ║
                    ╚═══════════════════════╝
                              │
                    ╔═══════════════════════╗
                    ║   Session Layer       ║
                    ║  Secure Cookies       ║
                    ║  CSRF Tokens          ║
                    ╚═══════════════════════╝
                              │
                    ╔═══════════════════════╗
                    ║   Authentication      ║
                    ║  Password Hashing     ║
                    ║  JWT Tokens           ║
                    ╚═══════════════════════╝
                              │
                    ╔═══════════════════════╗
                    ║   Transport Layer     ║
                    ║  HTTPS/TLS            ║
                    ║  Secure Headers       ║
                    ╚═══════════════════════╝
                              │
                    ╔═══════════════════════╗
                    ║   Infrastructure      ║
                    ║  Docker Isolation     ║
                    ║  Network Segmentation ║
                    ╚═══════════════════════╝


┌─────────────────────────────────────────────────────────────────────────┐
│                    QUICK REFERENCE                                       │
└─────────────────────────────────────────────────────────────────────────┘

🚀 STARTUP COMMANDS
  Docker:       docker-compose up --build
  Dev Mode:     docker-compose -f docker-compose.dev.yml up
  Local:        npm run dev (both terminals)
  Script:       ./start.sh

🔗 URLS
  Main App:     http://localhost:3000
  Attacker:     http://localhost:3002

🛑 SHUTDOWN
  Docker:       docker-compose down
  Cleanup:      docker-compose down -v --rmi all
  Local:        Ctrl+C in both terminals

📚 DOCUMENTATION
  Main:         README.md
  Docker:       DOCKER.md
  Summary:      PROJECT_SUMMARY.md
  Guidelines:   .github/copilot-instructions.md

🧪 TESTING
  XSS:          <script>alert('XSS')</script>
  SQL:          ' OR '1'='1' --
  CSRF:         Visit attacker site while logged in
  Cookie:       Inject XSS with cookie stealer URL


╔═══════════════════════════════════════════════════════════════════════╗
║                   ⚠️  EDUCATIONAL USE ONLY  ⚠️                        ║
║                                                                        ║
║  This project contains REAL, EXPLOITABLE vulnerabilities              ║
║  NEVER deploy to production or public internet                        ║
║  Use only for learning and security training                          ║
║                                                                        ║
║  Remember: With great power comes great responsibility                ║
╚═══════════════════════════════════════════════════════════════════════╝
