# Web Security Workshop

A comprehensive Next.js application demonstrating 16 common web security vulnerabilities with vulnerable code examples and secure solutions.

## 🎯 Purpose

This project is designed for educational purposes to help developers understand web security vulnerabilities and how to prevent them.

## ⚠️ Warning

**This application contains intentionally vulnerable code for educational purposes only. Never deploy this to production or expose it to the internet.**

## 🔐 Security Topics Covered

1. **Cross-Site Scripting (XSS)** - Injecting malicious scripts into web pages
2. **Plain Text Password Storage** - Storing passwords without hashing
3. **Cross-Site Request Forgery (CSRF)** - Forcing users to perform unwanted actions
4. **Session Hijacking** - Stealing user session tokens
5. **Man in the Middle Attack (MITM)** - Intercepting communications
6. **Privilege Escalation** - Gaining unauthorized elevated permissions
7. **SQL Injection** - Manipulating database queries
8. **Stored Queries/XSS** - Persistent malicious data storage
9. **Parameter Injection** - Manipulating URL/form parameters
10. **Command Injection** - Executing arbitrary system commands
11. **File Upload Vulnerabilities** - Exploiting file upload features
12. **Remote Code Execution (RCE)** - Running arbitrary code on server
13. **Mobile API Exposure** - Exposing sensitive API endpoints
14. **Clickjacking** - Tricking users into clicking hidden elements
15. **postMessage Vulnerabilities** - Insecure cross-origin communication
16. **Tabnabbing** - Manipulating parent windows via window.opener

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or navigate to the project directory:
\`\`\`bash
cd "web security"
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 Project Structure

\`\`\`
web security/
├── app/
│   ├── page.tsx                    # Home page with navigation
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   ├── xss/                        # XSS vulnerability demo
│   ├── csrf/                       # CSRF vulnerability demo
│   ├── sql-injection/              # SQL Injection demo
│   ├── session-hijacking/          # Session Hijacking demo
│   ├── mitm/                       # Man in the Middle demo
│   ├── privilege-escalation/       # Privilege Escalation demo
│   ├── plain-text-password/        # Password Storage demo
│   ├── stored-queries/             # Stored XSS demo
│   ├── parameter-injection/        # Parameter Injection demo
│   ├── command-injection/          # Command Injection demo
│   ├── file-upload/                # File Upload Vulnerabilities demo
│   ├── rce/                        # Remote Code Execution demo
│   ├── api-exposure/               # API Exposure demo
│   ├── clickjacking/               # Clickjacking demo
│   ├── postmessage/                # postMessage Vulnerabilities demo
│   ├── tabnabbing/                 # Tabnabbing demo
│   └── api/                        # API routes
│       ├── transfer/               # Vulnerable CSRF endpoint
│       ├── secure-transfer/        # Secure CSRF endpoint
│       ├── csrf-token/             # CSRF token generation
│       ├── login/                  # Vulnerable SQL Injection endpoint
│       ├── secure-login/           # Secure SQL endpoint
│       └── execute/                # Command Injection endpoint
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── README.md
\`\`\`

## 🎓 Workshop Usage

Each vulnerability page includes:

1. **Vulnerable Code Example** - Demonstrating the security flaw
2. **Secure Implementation** - Showing how to fix the vulnerability
3. **Attack Scenarios** - Real-world exploitation examples
4. **Best Practices** - Security recommendations
5. **Interactive Demos** - Try exploiting vulnerabilities safely

### How to Use This Workshop

1. **Start with the home page** - Get an overview of all vulnerabilities
2. **Click on any vulnerability** - See vulnerable vs secure code side-by-side
3. **Read the comments** - Understand why code is vulnerable
4. **Study the solutions** - Learn secure coding practices
5. **Try the demos** - Experiment safely in your local environment
6. **Compare implementations** - Understand the differences

## 🛡️ Security Best Practices

- Never trust user input
- Always validate and sanitize data server-side
- Use parameterized queries/prepared statements
- Implement proper authentication and authorization
- Use HTTPS everywhere
- Set security headers (CSP, X-Frame-Options, etc.)
- Hash passwords with bcrypt or argon2
- Implement CSRF protection
- Use secure session management
- Keep dependencies updated
- Follow principle of least privilege
- Regular security audits and penetration testing

## 🔧 Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React 19** - UI library

## 📖 Learning Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)

## ⚖️ License

This project is for educational purposes only. Use responsibly.

## 🤝 Contributing

This is a workshop project. Feel free to enhance the examples or add more security demonstrations.

## 📧 Contact

For questions or feedback about the workshop, please reach out to the workshop organizer.

---

**Remember: With great power comes great responsibility. Use this knowledge to build secure applications, not to harm others.**
