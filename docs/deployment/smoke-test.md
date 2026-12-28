# Smoke Test Record — Live Production Deployment

- **Application URL:** https://campuslostfoundnode.onrender.com
- **Hosting / Database:** Render (HTTPS) + Aiven Cloud MySQL (`defaultdb`, SSL)
- **Commit:** `8dca06ab29329468b00591bcc124f3f5f1d5806d` (`main`)
- **Date:** December 28, 2026
- **Tester:** CampusLostFoundNode Team (Jua Burce & John Carl B. Blanco)

## 1. Terminal `curl` Checks

### Health Check
Command:
```bash
curl.exe -i [https://campuslostfoundnode.onrender.com/health](https://campuslostfoundnode.onrender.com/health)