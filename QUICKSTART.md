# 🚀 Quick Start Guide - 5 Minutes to Running

> **New to this project? Start here!**

## What is this?

A hands-on web security workshop teaching 16 common vulnerabilities through real examples you can try yourself.

---

## ⚡ Fastest Way to Start

### If you have Docker (Recommended)

```bash
# 1. Open Terminal/Command Prompt

# 2. Navigate to project
cd "web security"

# 3. Start everything
docker-compose up --build

# 4. Open your browser
# Main Site: http://localhost:3000
# Attacker Site: http://localhost:3002

# 5. Start learning! 🎓
```

**That's it!** 🎉

---

## 📱 What You'll See

### Step 1: Main Dashboard (port 3000)
You'll see 16 colorful cards, each showing a different security vulnerability:
- Cross-Site Scripting (XSS)
- SQL Injection
- CSRF Attacks
- And 13 more...

### Step 2: Click Any Card
Each page shows:
- **Left side (RED)** - The dangerous vulnerable code
- **Right side (GREEN)** - The safe, secure code
- **Try it yourself** - Interactive demonstrations

### Step 3: Try the Attacks
Visit the attacker site (port 3002) to see real hacking scenarios:
- CSRF money transfer attack
- Clickjacking with fake buttons
- Phishing fake login pages
- Cookie theft demonstrations

---

## 🆘 Don't Have Docker?

### Alternative: Run Locally

**You'll need:**
- Node.js 18 or newer ([Download here](https://nodejs.org/))

**Then run:**
```bash
# Terminal 1 - Main Site
npm install
npm run dev

# Terminal 2 - Attacker Site
cd attacker-site
npm install
npm run dev
```

**Or use the automatic script:**
```bash
./start.sh
# Follow the menu prompts
```

---

## 🎯 Your First Demo (XSS Attack)

Let's try Cross-Site Scripting in 2 minutes:

1. **Open main site:** http://localhost:3000

2. **Click "Cross-Site Scripting (XSS)" card**

3. **Try Reflected XSS:**
   - Add this to the URL: `?name=<script>alert('Hacked!')</script>`
   - See the script execute! (That's the vulnerability)
   - Now look at the green secure code - see how it's prevented

4. **Try Stored XSS:**
   - In the "Stored XSS" section, enter a comment
   - Toggle "Vulnerable Mode"
   - Try this: `<img src=x onerror=alert('Stored XSS!')>`
   - See it persist and execute!
   - Switch to "Secure Mode" - see it safely displayed

5. **Steal Cookies:**
   - Open attacker site: http://localhost:3002/cookie-stealer
   - Copy one of the XSS payloads
   - Go back to main site XSS page
   - Paste the payload in vulnerable mode
   - See your cookies appear on attacker site!

**Congrats!** You just performed your first security attack (ethically). 🎓

---

## 🗺️ What to Learn Next

Follow this path:

### Beginners (Start here)
1. **XSS** - Most common web vulnerability
2. **CSRF** - Cross-site request forgery
3. **SQL Injection** - Database attacks
4. **Password Security** - Why plain text is bad

### Intermediate
5. **Session Hijacking** - Cookie theft
6. **Clickjacking** - Hidden iframe tricks
7. **File Upload** - Malicious files
8. **Command Injection** - Running OS commands

### Advanced
9. **Remote Code Execution** - Running arbitrary code
10. **Privilege Escalation** - Getting admin access
11. **API Exposure** - Insecure endpoints
12. **Tabnabbing** - Tab manipulation tricks

---

## 💡 Key Concepts

### Every Page Shows You:

**❌ Vulnerable Code (Red)**
- What NOT to do
- Why it's dangerous
- How attackers exploit it

**✅ Secure Code (Green)**
- The correct way
- How to prevent attacks
- Best security practices

---

## 🎓 Workshop Mode

If you're in a workshop:

1. **Listen to instructor** - They'll guide you through
2. **Ask questions** - No question is stupid
3. **Try the attacks** - Hands-on learning is best
4. **Review the code** - Read the comments carefully
5. **Practice later** - Come back and experiment more

---

## 🔄 Quick Commands

### Start everything
```bash
docker-compose up -d
```

### See what's running
```bash
docker ps
```

### View logs (see what's happening)
```bash
docker-compose logs -f
```

### Stop everything
```bash
docker-compose down
```

### Having issues? Complete reset
```bash
docker-compose down -v --rmi all
docker-compose up --build
```

---

## 🐛 Common Issues

### "Port already in use"
Someone else is using ports 3000 or 3002.

**Fix:**
```bash
# Find what's using port 3000
lsof -i :3000

# Kill it (replace PID with actual number)
kill -9 <PID>

# Or change ports in docker-compose.yml
```

### "Cannot connect to Docker daemon"
Docker isn't running.

**Fix:**
- Open Docker Desktop
- Wait for it to fully start (whale icon steady)
- Try again

### "Module not found" errors
Dependencies not installed.

**Fix:**
```bash
npm install
cd attacker-site && npm install
```

### Can't see the sites in browser
Give it a minute to build.

**Fix:**
```bash
# Watch the logs
docker-compose logs -f

# Look for "Ready in X seconds"
# Then try browser again
```

---

## 📚 More Help?

- **Full Documentation:** [README.md](README.md)
- **Docker Guide:** [DOCKER.md](DOCKER.md)
- **Complete Overview:** [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
- **Workshop Guide:** [WORKSHOP_CHECKLIST.md](WORKSHOP_CHECKLIST.md)
- **Architecture:** [ARCHITECTURE.md](ARCHITECTURE.md)

---

## ⚠️ Safety Reminder

This project has **real vulnerabilities** for learning:

✅ **Safe to use:**
- On your own computer
- In isolated environments
- For learning purposes
- In workshop settings

❌ **NEVER do this:**
- Deploy to internet
- Use in production
- Test on real websites
- Attack systems without permission

---

## 🎉 Ready to Go!

You now know enough to start learning. Remember:

1. **Start Docker** (or npm)
2. **Open http://localhost:3000**
3. **Click any vulnerability card**
4. **Read, try, learn!**

**Have fun learning security! 🔐**

---

## 🆘 Still Stuck?

Check the logs:
```bash
docker-compose logs -f
```

Or restart fresh:
```bash
docker-compose down
docker-compose up --build
```

---

**Next Steps:**
- Try your first XSS attack (see above)
- Explore the dashboard
- Click around and experiment
- Read the code comments
- Have fun! 😊
