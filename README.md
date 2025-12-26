# 🔐 Web Security Workshop - Complete Project

Educational platform demonstrating 16 web security vulnerabilities with real, practical examples.

## ⚠️ IMPORTANT WARNING

This project contains **INTENTIONALLY VULNERABLE CODE** for educational purposes only.

- **NEVER** deploy to production
- Use only in isolated development environments
- All vulnerabilities are real and exploitable
- For educational workshops and security training only

## 🎯 Features

✅ **16 Security Vulnerabilities** - Each with vulnerable and secure implementations  
✅ **Separate Attacker Site** - Realistic cross-origin attack demonstrations  
✅ **Dynamic Examples** - Real data flow, not just code snippets  
✅ **Docker Support** - Run everything with one command  
✅ **Interactive Demos** - Try attacks live, see real results  
✅ **Comprehensive Comments** - Every line explained for learning

## 📚 Vulnerability Coverage

### 1. **Cross-Site Scripting (XSS)** - 3 Types
- Reflected XSS (URL parameters)
- Stored XSS (Database persistence)
- DOM-based XSS (Client-side manipulation)

### 2. **Plain Text Password Storage**
- Vulnerable: Passwords in plain text
- Secure: bcrypt hashing with salt

### 3. **Cross-Site Request Forgery (CSRF)**
- Attacker site auto-submits malicious requests
- CSRF token protection implementation

### 4. **Session Hijacking**
- Cookie theft via XSS
- HttpOnly, Secure, SameSite cookie flags

### 5. **Man in the Middle (MITM)**
- HTTP vs HTTPS
- Certificate validation
- Network interception risks

### 6. **Privilege Escalation**
- Horizontal and vertical escalation
- Proper authorization checks

### 7. **SQL Injection**
- Classic SQL injection attacks
- Parameterized queries solution

### 8. **Stored Queries/XSS**
- Persistent malicious data
- Input sanitization and output encoding

### 9. **Parameter Injection**
- URL/query parameter manipulation
- Input validation and whitelisting

### 10. **Command Injection**
- OS command execution
- Safe alternatives and input sanitization

### 11. **File Upload Vulnerabilities**
- Malicious file uploads
- File type validation, size limits

### 12. **Remote Code Execution (RCE)**
- Arbitrary code execution
- Sandboxing and input validation

### 13. **Mobile API Exposure**
- Insecure API endpoints
- Authentication, rate limiting

### 14. **Clickjacking**
- Invisible iframe overlays
- X-Frame-Options and CSP

### 15. **postMessage Vulnerabilities**
- Cross-window communication
- Origin validation

### 16. **Tabnabbing**
- window.opener manipulation
- rel="noopener noreferrer"

## 🚀 Quick Start

### Option 1: Docker (Recommended for Workshops)

```bash
# Start all services (Main app + Attacker site)
docker-compose up --build

# Visit:
# Main Workshop: http://localhost:3000
# Attacker Site: http://localhost:3002
```

### Option 2: Local Development

```bash
# Terminal 1 - Main App
npm install
npm run dev
# Runs on http://localhost:3000

# Terminal 2 - Attacker Site
cd attacker-site
npm install
npm run dev
# Runs on http://localhost:3002
```

## 📦 Project Structure

```
web-security/
├── app/                          # Main application
│   ├── page.tsx                  # Workshop dashboard
│   ├── xss/                      # XSS demos (3 types)
│   ├── csrf/                     # CSRF demos
│   ├── sql-injection/            # SQL injection
│   ├── session-hijacking/        # Session security
│   ├── plain-text-password/      # Password hashing
│   ├── mitm/                     # MITM attacks
│   ├── privilege-escalation/     # Authorization
│   ├── stored-queries/           # Stored XSS
│   ├── parameter-injection/      # Input validation
│   ├── command-injection/        # Command execution
│   ├── file-upload/              # File uploads
│   ├── rce/                      # Remote code execution
│   ├── api-exposure/             # API security
│   ├── clickjacking/             # Frame attacks
│   ├── postmessage/              # postMessage security
│   └── tabnabbing/               # Tab navigation attacks
│
├── app/api/                      # Backend APIs
│   ├── xss/comments/             # XSS comment storage
│   ├── transfer/                 # CSRF vulnerable endpoint
│   ├── secure-transfer/          # CSRF protected endpoint
│   └── csrf-token/               # CSRF token generation
│
├── attacker-site/                # Malicious site simulator
│   ├── app/
│   │   ├── page.tsx              # Attacker dashboard
│   │   ├── csrf-attack/          # Auto-submit CSRF form
│   │   ├── clickjacking/         # Invisible iframe overlay
│   │   ├── tabnabbing/           # window.opener exploit
│   │   ├── phishing/             # Fake login page
│   │   └── cookie-stealer/       # XSS payload receiver
│   └── Dockerfile                # Attacker site container
│
├── docker-compose.yml            # Production orchestration
├── docker-compose.dev.yml        # Development with hot-reload
├── Dockerfile                    # Main app container
└── DOCKER.md                     # Docker documentation
```

## 🎓 Workshop Usage

### 1. Start the Environment

```bash
docker-compose up -d
```

### 2. Navigate to Main Dashboard

Open http://localhost:3000 - you'll see all 16 vulnerability cards.

### 3. Explore Each Vulnerability

Each page has:
- **Red Section (Left)**: Vulnerable code example
- **Green Section (Right)**: Secure implementation
- **Extensive Comments**: Explaining the issue and fix
- **Interactive Demos**: Try the attacks yourself

### 4. Cross-Origin Attack Demos

For CSRF, Clickjacking, Tabnabbing:
1. Open attacker site: http://localhost:3002
2. Select attack type
3. See real cross-origin exploitation

### 5. Real Data Flow Examples

**XSS with Stored Comments:**
```
1. Go to /xss
2. Try "Reflected XSS" - inject script in URL
3. Try "Stored XSS" - submit malicious comment
4. Try "DOM-based XSS" - manipulate innerHTML
5. See actual execution and data theft
```

**CSRF Attack:**
```
1. Login on main site (port 3000)
2. Open attacker site (port 3002)
3. Click "CSRF Attack"
4. Form auto-submits to main site
5. Unauthorized transfer occurs
```

**Cookie Stealer:**
```
1. Open cookie-stealer page (port 3002)
2. Copy XSS payload
3. Inject on main site XSS page
4. See stolen cookies appear on attacker site
```

## 🐳 Docker Commands

```bash
# Start everything
docker-compose up --build

# Development mode (hot-reload)
docker-compose -f docker-compose.dev.yml up

# View logs
docker-compose logs -f

# Stop everything
docker-compose down

# Clean up completely
docker-compose down -v --rmi all
```

See [DOCKER.md](DOCKER.md) for complete Docker documentation.

## 💻 Local Development (Without Docker)

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Setup

```bash
# Install main app
npm install

# Install attacker site
cd attacker-site
npm install
cd ..
```

### Run

```bash
# Terminal 1 - Main app (port 3000)
npm run dev

# Terminal 2 - Attacker site (port 3002)
cd attacker-site
npm run dev
```

### Build

```bash
# Build main app
npm run build
npm start

# Build attacker site
cd attacker-site
npm run build
npm start
```

## 📖 Learning Path

### Beginners

1. Start with **XSS** - most common vulnerability
2. Move to **CSRF** - understand cross-origin attacks
3. Learn **SQL Injection** - classic database attack
4. Study **Session Hijacking** - cookie security

### Intermediate

5. **Clickjacking** - UI redress attacks
6. **Tabnabbing** - tab manipulation
7. **Command Injection** - OS-level attacks
8. **File Upload** - malicious file handling

### Advanced

9. **RCE** - arbitrary code execution
10. **Privilege Escalation** - authorization bypass
11. **API Exposure** - mobile/API vulnerabilities
12. **postMessage** - cross-window communication

## 🔒 Security Best Practices Taught

### Input Validation
- Whitelist allowed characters
- Validate data types and formats
- Reject unexpected input

### Output Encoding
- Escape HTML entities
- Use safe templating
- Context-aware encoding

### Authentication & Authorization
- Strong password hashing (bcrypt)
- Secure session management
- Proper access controls
- Multi-factor authentication

### Secure Communication
- HTTPS everywhere
- Secure cookie flags (HttpOnly, Secure, SameSite)
- CORS configuration
- CSP headers

### Defense in Depth
- Multiple security layers
- Principle of least privilege
- Regular security audits
- Security headers (X-Frame-Options, CSP, etc.)

## 🛠️ Technologies Used

- **Next.js 15.5.9** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5.7.2** - Type safety
- **Tailwind CSS 3.4.17** - Styling
- **bcrypt 5.1.1** - Password hashing
- **jsonwebtoken 9.0.2** - JWT tokens
- **Docker & Docker Compose** - Containerization

## 📝 Code Structure

Each vulnerability page follows this pattern:

```tsx
export default function VulnerabilityPage() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* VULNERABLE SECTION - RED */}
      <div className="bg-red-50 border-red-500">
        <h2>❌ Vulnerable Code</h2>
        {/* Dangerous implementation */}
        <div dangerouslySetInnerHTML={{ __html: userInput }} />
        {/* Explanation comments */}
      </div>

      {/* SECURE SECTION - GREEN */}
      <div className="bg-green-50 border-green-500">
        <h2>✅ Secure Code</h2>
        {/* Safe implementation */}
        <div>{sanitize(userInput)}</div>
        {/* Prevention techniques */}
      </div>
    </div>
  )
}
```

## 🧪 Testing Vulnerabilities

### XSS Test Payloads

```javascript
<script>alert('XSS')</script>
<img src=x onerror=alert('XSS')>
<svg onload=alert('XSS')>
```

### SQL Injection Test

```sql
' OR '1'='1' --
admin' --
'; DROP TABLE users; --
```

### CSRF Test

1. Login on main site
2. Visit attacker site's CSRF page
3. Watch unauthorized action occur

### Cookie Theft Test

1. Inject XSS payload with cookie stealer URL
2. See cookies sent to attacker site
3. Observe session hijacking

## 📊 Workshop Presentation Flow

1. **Introduction** (5 min)
   - OWASP Top 10
   - Real-world impact
   - Workshop objectives

2. **XSS Deep Dive** (15 min)
   - 3 types demonstration
   - Live exploitation
   - Prevention techniques

3. **CSRF & Clickjacking** (10 min)
   - Cross-origin attacks
   - Token-based prevention
   - Frame protection

4. **SQL Injection** (10 min)
   - Classic attack
   - Parameterized queries
   - ORM benefits

5. **Session & Authentication** (10 min)
   - Cookie security
   - Password hashing
   - Session management

6. **Advanced Topics** (10 min)
   - RCE, Command Injection
   - File uploads
   - API security

7. **Q&A and Hands-on** (20 min)
   - Students try attacks
   - Discuss real scenarios
   - Best practices review

## 🤝 Contributing

This is an educational project. Contributions welcome:

- Add new vulnerabilities
- Improve explanations
- Add more test cases
- Enhance documentation

## 📚 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Web Security Academy](https://portswigger.net/web-security)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

## 📄 License

MIT License - Educational Use Only

## 👨‍🏫 For Instructors

### Pre-Workshop Setup (15 minutes before)

```bash
# 1. Clone and setup
git clone <your-repo>
cd web-security

# 2. Start Docker
docker-compose up -d

# 3. Verify
curl http://localhost:3000
curl http://localhost:3002

# 4. Prepare browser tabs
# - Main site (3000)
# - Attacker site (3002)
# - DevTools console
```

### During Workshop

- Live code vulnerabilities
- Show real exploits
- Explain prevention techniques
- Encourage hands-on testing
- Discuss real-world examples

### Post-Workshop

- Share GitHub repository
- Provide additional resources
- Assign practice exercises
- Schedule follow-up Q&A

## 🎬 Demo Scenarios

### Scenario 1: The Phishing Attack

1. User on main site clicks "Check this out" link
2. Opens attacker site in new tab
3. Attacker site changes original tab to phishing page
4. User returns, sees "session expired"
5. Enters credentials → STOLEN!

### Scenario 2: The CSRF Money Transfer

1. User logged into banking site
2. Receives email with "Click for free gift"
3. Clicks link → attacker site
4. Hidden form auto-submits
5. Money transferred without user knowledge

### Scenario 3: The XSS Cookie Theft

1. Attacker posts comment with XSS payload
2. Victim views comment page
3. JavaScript executes, sends cookies to attacker
4. Attacker uses cookies → full account access

---

## 🙏 Acknowledgments

Built for educational purposes to teach secure coding practices.

**Remember:** With great power comes great responsibility. Use this knowledge to build secure applications, not to harm others.

---

## 📞 Support

For workshop support or questions:
- Open an issue on GitHub
- Check existing documentation
- Review code comments

**Happy Learning! 🔐**
