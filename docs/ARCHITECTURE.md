# System Architecture Overview

## Component Breakdown
1. **Cloud API (Spring Boot):** Manages tracked items, price logs, notifications, and worker authentication.
2. **Database (PostgreSQL):** Stores relational data for items and time-series price history.
3. **Local Worker (Python/Playwright):** Periodically polls the API for target URLs, extracts live prices on a residential IP, and reports data back.

# Terminal commands
1. ./mvnw spring-boot:run
2. npm run dev



# System Architecture
* **Database Tier:** PostgreSQL running in a Docker container, managed via Flyway migrations.
* **Backend Tier:** Java 21 / Spring Boot REST API (Port 8080). Handles data persistence and serves as the central hub. Secured via API Key middleware.
* **Worker Tier:** Python / Playwright residential scraper running as a cron job with macro-jitter to prevent bot detection.
* **Frontend Tier:** React SPA managed by Vite (Port 5173). Styled with Tailwind CSS. Communicates with the backend via Vite API proxy.