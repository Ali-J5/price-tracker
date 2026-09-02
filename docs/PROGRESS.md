# Project Progress & Checkpoint Log

## [Phase 1.1] Environment & Documentation Setup
* **Status:** In Progress
* **Completed:** Repository initialized, `.gitignore` configured, baseline documentation structure established.

# Project Progress & Checkpoint Log

## [Phase 1.1] Environment & Documentation Setup
* **Status:** Completed
* **Completed:** Repository initialized, `.gitignore` configured, baseline documentation established, and pushed to GitHub `main`.

## [Phase 1.2] Scaffolding the Spring Boot API
* **Status:** Completed
* **Completed:** Generated Spring Boot 4.1 base project with Web and Actuator dependencies. Verified local Maven build. Code merged to `main`.

## [Phase 1.3] Dockerizing the API
* **Status:** Completed
* **Completed:** Created multi-stage `Dockerfile` using Java 21 Alpine. Successfully tested local container build. 

---
**Phase 1 Complete.**


## [Phase 2.1] PostgreSQL & Flyway Migrations
* **Status:** Completed
* **Completed:** Configured `docker-compose.yml` for local PostgreSQL. Added JPA and Flyway starter dependencies. Successfully executed `V1__init_schema.sql` to build `tracked_items` and `price_logs` tables.

## [Phase 2.2] JPA Entities & Repositories
* **Status:** Completed
* **Completed:** Created `TrackedItem` and `PriceLog` JPA entities with BigDecimal precision and Lazy loading. Created Spring Data Repositories for database access. Passed application context load tests.

---
**Phase 2 Complete.**


## [Phase 3.1] DTOs & Service Layer
* **Status:** Completed
* **Completed:** Implemented immutable Java 21 Records for `TrackedItem` DTOs. Built `TrackedItemService` to encapsulate business logic and integrated SLF4J structured logging for safe observability.

## [Phase 3.2] REST Controllers
* **Status:** Completed
* **Completed:** Built `TrackedItemController` handling GET and POST requests. Mapped incoming JSON to DTOs and returned proper `ResponseEntity` HTTP status codes. Validated endpoints locally via cURL.

## [Phase 3.3] API Key Security Middleware
* **Status:** Completed
* **Completed:** Implemented `ApiKeyFilter` extending `OncePerRequestFilter` to intercept `/api/` traffic. Enforced `X-API-KEY` header validation with configurable secrets via `@Value`. Verified `401 Unauthorized` and `200 OK` behaviors locally via cURL.

---
**Phase 3 Complete.**


## [Phase 4.1] Local Worker Environment Setup
* **Status:** Completed
* **Completed:** Initialized isolated Python `venv` inside the `/worker` directory. Installed `playwright` (Chromium) and `requests`. Generated `requirements.txt` and created baseline script.

## [Phase 4.2] Core Scraping Logic
* **Status:** Completed
* **Completed:** Implemented Playwright script to navigate Amazon and extract pricing elements. Configured stealth HTTP headers and User-Agent to bypass WAF bot detection in headless mode. Built Regex function to clean currency strings into raw floats.

## [Phase 4.3] API Price Logging Endpoint
* **Status:** Completed
* **Completed:** Created `PriceLogRequest` DTO. Added `addPriceLog` business logic in `TrackedItemService`. Exposed `POST /api/items/{id}/prices` endpoint in the controller to receive data from the worker.

## [Phase 4.4] The Full API Loop
* **Status:** Completed
* **Completed:** Integrated Python scraper with Spring Boot API. Configured `requests` to fetch pending items and POST scraped prices. Implemented micro-timing politeness delays (4-9 seconds) to prevent WAF bot detection.

---
**Phase 4 Complete.**


## [Phase 5.1] Bash Jitter Wrapper
* **Status:** Completed
* **Completed:** Wrote `run_scraper.sh` wrapper script. Implemented randomized macro-timing jitter (1 to 15 minutes) via bash `sleep` to mask automated execution signatures. Verified virtual environment activation and execution cascade.

## [Phase 5.2] The Crontab Scheduler
* **Status:** Completed
* **Completed:** Configured native macOS `crontab` to execute the bash wrapper every 4 hours.

---
**Phase 5 Complete. Backend Architecture Finalized.**

## NOTES FOR PAUSING SCARAPER
# Operations & Maintenance 

## Cron Job (Scraper Automation) Management
The Python scraper runs as a background task via macOS `crontab`.

* **View the schedule:** Run `crontab -l` in the terminal.
* **Edit/Pause the schedule:** Run `crontab -e`. To temporarily pause the scraper, add a `#` at the beginning of the cron line to comment it out. Save and exit (`:wq`).
* **Kill the schedule:** Run `crontab -r` to permanently remove the automated task.
* **View execution logs:** Run `tail -f worker/cron.log` to see real-time output and verify the scraper is running properly.


## [Phase 6.1] React + Vite Frontend Scaffolding
* **Status:** Completed
* **Completed:** Pivoted from static HTML to a decoupled React Single Page Application (SPA). Scaffolded environment using Vite. Installed and configured Tailwind CSS. Set up Vite proxy to route `/api` requests to the Spring Boot backend on port 8080 to avoid CORS issues.

## [Phase 6.2] Frontend UI Polish
* **Status:** Completed
* **Completed:** Applied a custom design system using Tailwind CSS, incorporating warm neutral palettes, diffused shadows, and serif typography (Lora) to create an editorial-style interface. 

---
**PROJECT VERSION 1 COMPLETE.**
**Architecture:** PostgreSQL (Docker) -> Java Spring Boot API -> Python Playwright Scraper (Cron) -> React SPA (Vite/Tailwind).

