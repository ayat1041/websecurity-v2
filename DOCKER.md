# Web Security Workshop - Docker Setup

## 🐳 Docker Commands

### Production Build & Run

```bash
# Build and start all services
docker-compose up --build

# Start in detached mode (background)
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild specific service
docker-compose build main-app
docker-compose build attacker-site
```

### Development Mode with Hot-Reload

```bash
# Start development environment with hot-reload
docker-compose -f docker-compose.dev.yml up

# Rebuild and start
docker-compose -f docker-compose.dev.yml up --build

# Stop development environment
docker-compose -f docker-compose.dev.yml down
```

## 📦 Services & Ports

| Service | Port | URL | Description |
|---------|------|-----|-------------|
| Main App | 3000 | http://localhost:3000 | Web Security Workshop |
| Attacker Site | 3002 | http://localhost:3002 | Malicious Site Simulator |

## 🚀 Quick Start with Docker

### Option 1: Production Mode (Optimized)

```bash
# From project root directory
docker-compose up --build

# Wait for both services to start, then visit:
# Main App: http://localhost:3000
# Attacker Site: http://localhost:3002
```

### Option 2: Development Mode (Hot-Reload)

```bash
# From project root directory
docker-compose -f docker-compose.dev.yml up --build

# Code changes will auto-reload
```

## 🔍 Verify Services

```bash
# Check running containers
docker ps

# Check logs for main app
docker logs web-security-main -f

# Check logs for attacker site
docker logs web-security-attacker -f

# Access container shell
docker exec -it web-security-main sh
```

## 🛑 Stop & Clean Up

```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Remove all workshop containers and images
docker-compose down --rmi all
```

## 📝 Troubleshooting

### Port Already in Use

```bash
# If ports 3000 or 3002 are in use:
# Option 1: Stop local development servers
# Option 2: Change ports in docker-compose.yml

# Edit docker-compose.yml:
ports:
  - "3001:3000"  # Map to different host port
```

### Container Build Errors

```bash
# Clean build
docker-compose down
docker system prune -a
docker-compose up --build
```

### Hot-Reload Not Working (Dev Mode)

```bash
# Ensure you're using dev compose file
docker-compose -f docker-compose.dev.yml up

# Check volume mounts in docker-compose.dev.yml
# Make sure source code is mounted correctly
```

## 🏗️ Project Structure

```
web security/
├── Dockerfile              # Production build for main app
├── Dockerfile.dev          # Development build for main app
├── docker-compose.yml      # Production orchestration
├── docker-compose.dev.yml  # Development orchestration
├── app/                    # Main app source code
├── attacker-site/
│   ├── Dockerfile          # Production build for attacker site
│   ├── Dockerfile.dev      # Development build for attacker site
│   └── app/                # Attacker site source code
└── DOCKER.md               # This file
```

## 🎓 Workshop Usage

### Starting the Workshop

1. **Start all services:**
   ```bash
   docker-compose up -d
   ```

2. **Verify services are running:**
   ```bash
   docker ps
   ```

3. **Open in browser:**
   - Main Workshop: http://localhost:3000
   - Attacker Site: http://localhost:3002

4. **Follow workshop demonstrations:**
   - Each vulnerability page shows vulnerable and secure code
   - Cross-origin attacks use attacker site (port 3002)
   - Real-time demonstrations with actual exploits

### During Workshop

- **View real-time logs:**
  ```bash
  docker-compose logs -f
  ```

- **Restart specific service:**
  ```bash
  docker-compose restart main-app
  docker-compose restart attacker-site
  ```

### After Workshop

```bash
# Stop all services
docker-compose down

# Clean up everything
docker-compose down -v --rmi all
```

## 🔐 Security Notes

⚠️ **WARNING:** This project contains intentionally vulnerable code for educational purposes.

- **NEVER** deploy this to production
- Use only in isolated development/workshop environments
- Contains real exploitable vulnerabilities
- Attacker site simulates malicious behavior

## 🐛 Common Issues

### 1. Network Connectivity Between Containers

Both services are on the same Docker network (`security-workshop`), allowing cross-origin requests for CSRF demonstrations.

### 2. File Permissions

If you encounter permission issues on Linux:
```bash
sudo chown -R $USER:$USER .
```

### 3. Memory Issues

Increase Docker memory if builds fail:
- Docker Desktop → Settings → Resources → Memory (4GB+)

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Next.js Docker Deployment](https://nextjs.org/docs/deployment#docker-image)
