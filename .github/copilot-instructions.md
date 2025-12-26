# Web Security Workshop Project

## Project Overview
Multi-container Next.js 15 project demonstrating 16 web security vulnerabilities with real, practical examples including a separate attacker site for cross-origin attack demonstrations.

## ✅ Enhanced Project Complete!

### Main Application (Port 3000)
All 16 vulnerability modules with vulnerable & secure code:
1. ✅ Cross-Site Scripting (XSS) - 3 types: Reflected, Stored, DOM-based
2. ✅ Plain Text Password Storage
3. ✅ Cross-Site Request Forgery (CSRF)
4. ✅ Session Hijacking
5. ✅ Man in the Middle Attack (MITM)
6. ✅ Privilege Escalation
7. ✅ SQL Injection
8. ✅ Stored Queries/XSS
9. ✅ Parameter Injection
10. ✅ Command Injection
11. ✅ File Upload Vulnerabilities
12. ✅ Remote Code Execution (RCE)
13. ✅ Mobile API Exposure
14. ✅ Clickjacking
15. ✅ postMessage Vulnerabilities
16. ✅ Tabnabbing

### Attacker Site (Port 3002)
Separate malicious site simulator with:
1. ✅ CSRF Attack - Auto-submitting forms
2. ✅ Clickjacking - Invisible iframe overlay
3. ✅ Tabnabbing - window.opener manipulation
4. ✅ Phishing - Fake login page
5. ✅ Cookie Stealer - XSS payload receiver

## 🚀 Quick Start

### Option 1: Docker (Recommended)
```bash
# Start all services
docker-compose up --build

# Development mode with hot-reload
docker-compose -f docker-compose.dev.yml up

# Main app: http://localhost:3000
# Attacker site: http://localhost:3002
```

### Option 2: Local Development
```bash
# Terminal 1 - Main app
npm install
npm run dev  # Port 3000

# Terminal 2 - Attacker site
cd attacker-site
npm install
npm run dev  # Port 3002
```

## 📁 Project Structure

```
web-security/
├── app/                    # Main workshop application
│   ├── page.tsx           # Dashboard with all 16 vulnerabilities
│   ├── xss/               # XSS (3 types: Reflected, Stored, DOM)
│   ├── csrf/              # CSRF demos
│   └── [other vulnerabilities]/
│
├── app/api/               # Backend APIs
│   ├── xss/comments/     # Stored XSS comment API
│   ├── transfer/         # CSRF vulnerable endpoint
│   └── secure-transfer/  # CSRF protected endpoint
│
├── attacker-site/        # Malicious site simulator
│   ├── app/
│   │   ├── page.tsx              # Attacker dashboard
│   │   ├── csrf-attack/          # CSRF exploitation
│   │   ├── clickjacking/         # Iframe overlay attack
│   │   ├── tabnabbing/           # window.opener exploit
│   │   ├── phishing/             # Fake login page
│   │   └── cookie-stealer/       # XSS payload receiver
│   └── Dockerfile                # Container config
│
├── docker-compose.yml            # Production setup
├── docker-compose.dev.yml        # Dev setup with hot-reload
├── Dockerfile                    # Main app container
└── DOCKER.md                     # Complete Docker docs
```

## 🎓 Key Features

### Dynamic Examples
- Real data flow, not just code samples
- In-memory comment storage for Stored XSS
- Actual cookie theft demonstration
- Cross-origin attack simulations

### Two-Column Layout
- ❌ Left: Vulnerable code (red)
- ✅ Right: Secure code (green)
- Extensive inline comments explaining issues and fixes

### Interactive Demonstrations
- Try attacks yourself
- See real-time results
- Observe actual exploitations
- Learn by doing

## Development Guidelines

### Adding New Vulnerabilities
1. Create page in `/app/[vulnerability-name]/page.tsx`
2. Use two-column layout (vulnerable vs secure)
3. Add extensive comments explaining attack and defense
4. Include interactive examples with real data
5. Add to dashboard in `/app/page.tsx`

### Cross-Origin Attacks
For attacks requiring different origins (CSRF, Clickjacking, Tabnabbing):
1. Create attacker page in `/attacker-site/app/[attack]/page.tsx`
2. Target main app endpoints (http://localhost:3000)
3. Demonstrate real cross-origin exploitation
4. Show defense mechanisms

### Code Standards
- TypeScript for type safety
- Tailwind CSS for styling
- Server Components by default
- Client Components ('use client') when needed
- Comment EVERY line explaining security implications

## ⚠️ Important Security Notes

### FOR EDUCATIONAL USE ONLY
- Contains REAL, EXPLOITABLE vulnerabilities
- NEVER deploy to production
- Use only in isolated environments
- All attacks are functional and demonstrate real threats

### Docker Isolation
- Containers provide isolation
- Network bridge allows inter-container communication
- Perfect for workshop demonstrations
- Easy cleanup after training

## 🐳 Docker Details

### Services
- **main-app**: Workshop application (port 3000)
- **attacker-site**: Malicious simulator (port 3002)
- **Network**: `security-workshop` bridge network

### Commands
```bash
# Start
docker-compose up -d

# Logs
docker-compose logs -f

# Stop
docker-compose down

# Clean
docker-compose down -v --rmi all
```

See [DOCKER.md](DOCKER.md) for complete documentation.

## 📚 Workshop Usage

1. Start both services (Docker or local)
2. Open main dashboard: http://localhost:3000
3. Click any vulnerability card to see demonstrations
4. For cross-origin attacks, open attacker site: http://localhost:3002
5. Follow step-by-step demos on each page
6. Try attacks yourself in interactive sections
7. Review secure implementations and comments

## Technologies

- Next.js 15.5.9 (App Router)
- React 19.0.0
- TypeScript 5.7.2
- Tailwind CSS 3.4.17
- bcrypt 5.1.1
- jsonwebtoken 9.0.2
- Docker & Docker Compose
