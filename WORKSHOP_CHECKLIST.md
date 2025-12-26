# 📋 Workshop Instructor Checklist

## 📅 1 Week Before Workshop

### Preparation
- [ ] Review all 16 vulnerability demonstrations
- [ ] Test Docker setup on your machine
- [ ] Prepare presentation slides (optional)
- [ ] Create workshop schedule/agenda
- [ ] Send pre-workshop requirements to participants:
  - [ ] Docker Desktop installed (or Node.js 18+)
  - [ ] Git installed
  - [ ] Modern web browser
  - [ ] Text editor/IDE (VS Code recommended)

### Content Review
- [ ] Walk through each vulnerability page
- [ ] Test all interactive demonstrations
- [ ] Verify attacker site exploits work
- [ ] Prepare real-world examples for each vulnerability
- [ ] Create quiz questions (optional)

---

## 🎯 1 Day Before Workshop

### Technical Setup
- [ ] Clone repository on workshop machine
- [ ] Test Docker Compose setup
  ```bash
  docker-compose up -d
  # Verify both sites accessible
  ```
- [ ] Verify network connectivity
- [ ] Test projector/screen sharing
- [ ] Prepare backup internet connection

### Environment Check
- [ ] Main app accessible: http://localhost:3000
- [ ] Attacker site accessible: http://localhost:3002
- [ ] All vulnerability pages loading correctly
- [ ] API endpoints responding
- [ ] Docker logs showing no errors

### Materials
- [ ] Print handouts (optional):
  - [ ] OWASP Top 10 reference
  - [ ] Vulnerability cheat sheet
  - [ ] Code samples
- [ ] Prepare demo scenarios
- [ ] Create workshop Zoom/Teams link (if virtual)

---

## 🌅 Morning of Workshop (2 hours before)

### System Startup
```bash
# 1. Navigate to project
cd "web-security"

# 2. Start services
docker-compose up -d

# 3. Verify status
docker ps
curl http://localhost:3000
curl http://localhost:3002

# 4. Check logs
docker-compose logs -f
```

### Browser Setup
- [ ] Open multiple tabs:
  - [ ] Tab 1: Main app dashboard (http://localhost:3000)
  - [ ] Tab 2: Attacker site (http://localhost:3002)
  - [ ] Tab 3: Developer tools console
  - [ ] Tab 4: Network inspector
- [ ] Clear browser cache
- [ ] Disable browser extensions that might interfere
- [ ] Set zoom level for visibility (125-150%)

### Development Environment
- [ ] Open VS Code with project
- [ ] Terminal ready for live coding
- [ ] Code snippets prepared
- [ ] Screen recording software ready (optional)

---

## 🎓 During Workshop - Flow Checklist

### 1. Introduction (5-10 minutes)
- [ ] Welcome participants
- [ ] Brief self-introduction
- [ ] Workshop objectives overview
- [ ] OWASP Top 10 introduction
- [ ] Real-world impact examples
- [ ] Set expectations: hands-on, questions welcome

### 2. Environment Setup (10-15 minutes)
- [ ] Share repository link
- [ ] Guide participants through setup:
  ```bash
  git clone <repository-url>
  cd web-security
  docker-compose up -d
  ```
- [ ] Verify everyone can access:
  - [ ] http://localhost:3000
  - [ ] http://localhost:3002
- [ ] Troubleshoot any issues

### 3. Dashboard Overview (5 minutes)
- [ ] Show main dashboard
- [ ] Explain two-column layout (vulnerable vs secure)
- [ ] Navigate through vulnerabilities
- [ ] Point out interactive demos

### 4. XSS Deep Dive (15 minutes)
- [ ] Navigate to /xss page
- [ ] **Reflected XSS:**
  - [ ] Show URL parameter injection
  - [ ] Demo: `?name=<script>alert('XSS')</script>`
  - [ ] Explain why it executes
  - [ ] Show secure implementation
- [ ] **Stored XSS:**
  - [ ] Submit malicious comment
  - [ ] Show persistence in "vulnerable mode"
  - [ ] Demonstrate cookie theft payload
  - [ ] Show secure mode with sanitization
- [ ] **DOM-based XSS:**
  - [ ] Show innerHTML vs textContent
  - [ ] Live code manipulation
  - [ ] Explain client-side risks

**Key Takeaway:** Always sanitize user input and encode output

### 5. CSRF Attack (10 minutes)
- [ ] Navigate to /csrf on main site
- [ ] Show vulnerable transfer endpoint
- [ ] Open attacker site: /csrf-attack
- [ ] Demonstrate auto-submit form
- [ ] Show unauthorized transfer occurs
- [ ] Explain CSRF token solution
- [ ] Show secure-transfer endpoint

**Key Takeaway:** Use CSRF tokens for state-changing operations

### 6. Clickjacking Demo (5 minutes)
- [ ] Open attacker site: /clickjacking
- [ ] Show "Win $1000" fake button
- [ ] Explain hidden iframe underneath
- [ ] Show browser blocking (X-Frame-Options)
- [ ] Discuss CSP frame-ancestors

**Key Takeaway:** Set X-Frame-Options and CSP headers

### 7. Cookie Theft & Session Hijacking (10 minutes)
- [ ] Open cookie-stealer page
- [ ] Copy XSS payload
- [ ] Inject on main site XSS page
- [ ] Show stolen cookies appear
- [ ] Explain session hijacking
- [ ] Show HttpOnly, Secure, SameSite flags

**Key Takeaway:** Secure cookies + prevent XSS = secure sessions

### 8. SQL Injection (10 minutes)
- [ ] Navigate to /sql-injection
- [ ] Show vulnerable query
- [ ] Demo: `admin' OR '1'='1' --`
- [ ] Explain query manipulation
- [ ] Show parameterized queries solution
- [ ] Discuss prepared statements

**Key Takeaway:** Never concatenate SQL, use parameterized queries

### 9. Password Security (5 minutes)
- [ ] Navigate to /plain-text-password
- [ ] Show dangerous plain text storage
- [ ] Explain bcrypt hashing
- [ ] Show secure implementation
- [ ] Discuss salt and rounds

**Key Takeaway:** Always hash passwords with bcrypt/argon2

### 10. Additional Vulnerabilities (15 minutes)
Quick demos of remaining topics:
- [ ] Command Injection - OS command execution
- [ ] File Upload - malicious file handling
- [ ] Privilege Escalation - authorization bypass
- [ ] Tabnabbing - window.opener manipulation
- [ ] Phishing - fake login page
- [ ] Parameter Injection - input validation

### 11. Hands-on Practice (20 minutes)
- [ ] Let participants try attacks themselves
- [ ] Walk around to help (if in-person)
- [ ] Monitor chat for questions (if virtual)
- [ ] Encourage experimentation
- [ ] Share interesting findings

### 12. Q&A and Wrap-up (10-15 minutes)
- [ ] Answer questions
- [ ] Discuss real-world scenarios
- [ ] Share additional resources
- [ ] Provide contact information
- [ ] Send follow-up materials link

---

## 🎬 Live Coding Tips

### For Each Vulnerability
1. **Show the problem first:**
   - Demo the exploit
   - Make it visual and impactful
   
2. **Explain why it works:**
   - Walk through the vulnerable code
   - Point out specific lines
   - Explain the attack vector

3. **Show the solution:**
   - Display secure code side-by-side
   - Explain prevention technique
   - Demonstrate it working safely

4. **Real-world context:**
   - Give actual breach examples
   - Discuss impact and consequences
   - Relate to participants' work

### Engagement Techniques
- [ ] Ask questions throughout
- [ ] Encourage participants to predict outcomes
- [ ] Share personal experiences
- [ ] Use analogies for complex concepts
- [ ] Keep energy high

---

## 🚨 Troubleshooting Guide

### Issue: Docker not starting
```bash
# Check Docker daemon
docker info

# Restart Docker Desktop
# Then retry:
docker-compose up --build
```

### Issue: Port already in use
```bash
# Find process using port 3000
lsof -i :3000

# Kill if needed
kill -9 <PID>

# Or change ports in docker-compose.yml
```

### Issue: Browser blocks iframe
**Expected behavior!** Explain that modern browsers prevent clickjacking.
Point out this is the defense mechanism working.

### Issue: Cookies not being stolen
- [ ] Check browser console for errors
- [ ] Verify XSS payload executed
- [ ] Check attacker site URL is correct
- [ ] Ensure cookies exist to steal

### Issue: CSRF not working
- [ ] Verify main app has session/cookies
- [ ] Check CORS settings
- [ ] Confirm form action URL is correct
- [ ] Check browser network tab

---

## 📊 Post-Workshop Tasks

### Immediate (Same Day)
- [ ] Stop Docker containers:
  ```bash
  docker-compose down
  ```
- [ ] Save participant questions
- [ ] Note any technical issues
- [ ] Back up any workshop recordings

### Follow-up (Within 3 Days)
- [ ] Send thank you email
- [ ] Share additional resources:
  - [ ] Repository link
  - [ ] OWASP references
  - [ ] Practice exercises
  - [ ] Quiz (optional)
- [ ] Request feedback
- [ ] Schedule follow-up session (optional)

### Improvement (Within 1 Week)
- [ ] Review feedback
- [ ] Update content based on questions
- [ ] Add requested examples
- [ ] Fix any bugs discovered
- [ ] Update documentation

---

## 📚 Additional Resources to Share

### Essential Links
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Web Security Academy](https://portswigger.net/web-security)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)
- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/)

### Practice Platforms
- [HackTheBox](https://www.hackthebox.com/)
- [TryHackMe](https://tryhackme.com/)
- [PentesterLab](https://pentesterlab.com/)
- [DVWA](https://github.com/digininja/DVWA)

### Books
- "Web Application Security" by Andrew Hoffman
- "The Tangled Web" by Michal Zalewski
- "The Web Application Hacker's Handbook"

---

## 🎯 Success Metrics

Workshop is successful if participants can:
- [ ] Identify common web vulnerabilities
- [ ] Explain how attacks work
- [ ] Implement basic security measures
- [ ] Recognize vulnerable code patterns
- [ ] Use security best practices

---

## 💡 Pro Tips

### Pacing
- Don't rush through demos
- Allow time for questions
- Adjust based on audience experience
- Take breaks if workshop is long

### Energy Management
- Start with high-impact demos (XSS, CSRF)
- Mix serious content with lighter moments
- Use real-world stories
- Encourage participation

### Virtual Workshop Specific
- [ ] Test screen sharing beforehand
- [ ] Use polls for engagement
- [ ] Monitor chat actively
- [ ] Record session (with permission)
- [ ] Use breakout rooms for hands-on

### In-Person Specific
- [ ] Walk around during hands-on
- [ ] Use whiteboard for diagrams
- [ ] Bring printed handouts
- [ ] Prepare room early

---

## ⚡ Quick Command Reference

```bash
# Start workshop
docker-compose up -d

# View logs
docker-compose logs -f

# Restart specific service
docker-compose restart main-app
docker-compose restart attacker-site

# Stop workshop
docker-compose down

# Full cleanup
docker-compose down -v --rmi all

# Check status
docker ps
docker-compose ps

# View resource usage
docker stats
```

---

## 📞 Emergency Contacts

Have these ready just in case:
- [ ] IT support number
- [ ] Workshop coordinator contact
- [ ] Backup instructor (if available)
- [ ] Venue/facility contact (in-person)
- [ ] Platform support (virtual)

---

## ✅ Final Checklist

Before starting workshop:
- [ ] All services running
- [ ] Browser tabs prepared
- [ ] Code editor open
- [ ] Presentation ready (if using)
- [ ] Recording started (if recording)
- [ ] Participants can access services
- [ ] Questions welcome atmosphere set

---

## 🎉 You're Ready!

Remember:
- **Be enthusiastic** - Your energy is contagious
- **Be patient** - Everyone learns at different speeds
- **Be practical** - Focus on real-world applicability
- **Be safe** - Emphasize ethical use
- **Have fun** - Security can be exciting!

**Good luck with your workshop! 🚀**

---

*For questions or issues during workshop setup, refer to:*
- [README.md](README.md) - Main documentation
- [DOCKER.md](DOCKER.md) - Docker troubleshooting
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Complete overview
