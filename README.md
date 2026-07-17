# 🚀 FlowDesk

> A modern, production-grade SaaS Project Management Platform built with a TypeScript monorepo architecture.

FlowDesk is being built as a real-world SaaS application while serving as a complete backend and frontend engineering learning project. Every feature is implemented using production engineering practices, focusing on scalability, maintainability, security, and developer experience.

---

# 📖 Vision

FlowDesk aims to become a complete project management ecosystem similar to:

- Jira
- Linear
- Asana
- ClickUp
- Monday.com

while demonstrating how a production SaaS application is designed and implemented from scratch.

---

# 🎯 Goals

- Build a production-ready SaaS application.
- Follow enterprise-level coding standards.
- Learn every technology from first principles before implementation.
- Keep commits small and meaningful.
- Maintain clean architecture and high code quality.
- Containerize the entire development environment.
- Document every architectural decision.

---

# 🏗 Monorepo Structure

```
flowdesk/

├── backend/          # Express API
├── frontend/         # Next.js Application
├── shared/           # Shared Types & Utilities
├── docker/           # Docker & Docker Compose
├── docs/             # Documentation
├── scripts/          # Helper Scripts
├── .github/          # GitHub Actions
├── .vscode/          # VS Code Settings
└── README.md
```

---

# 🛠 Tech Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Shadcn UI
- TanStack Query
- React Hook Form
- Zod

---

## Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt
- Zod
- Pino

---

## DevOps

- Docker
- Docker Compose
- ESLint
- Prettier
- Husky
- lint-staged
- GitHub Actions _(Planned)_

---

## Infrastructure (Planned)

- Redis
- BullMQ
- Socket.io
- AWS S3
- AWS SES
- Nginx

---

# ✨ Planned Features

## Authentication

- User Registration
- Login
- Logout
- Refresh Tokens
- JWT Authentication
- RBAC
- Password Reset
- Email Verification

---

## Organization Management

- Organizations
- Teams
- Members
- Invitations
- Permissions

---

## Workspace Management

- Multiple Workspaces
- Workspace Settings
- Workspace Roles

---

## Project Management

- Projects
- Boards
- Lists
- Tasks
- Labels
- Milestones

---

## Task Management

- Assign Users
- Due Dates
- Priorities
- Attachments
- Activity Timeline

---

## Collaboration

- Comments
- Mentions
- Notifications
- Real-time Chat
- Presence

---

## Productivity

- Calendar View
- Kanban View
- Timeline View
- Dashboard
- Search

---

## Billing

- Subscription Plans
- Razorpay Integration
- Usage Tracking

---

# 📂 Backend Architecture

```
backend/

src/

config/

controllers/

middleware/

models/

routes/

services/

types/

utils/

app.ts

server.ts
```

---

# 📂 Frontend Architecture

```
frontend/

src/

app/

components/

hooks/

lib/

services/

store/

types/

utils/
```

---

# 🔐 Security

The application follows security best practices.

- Password Hashing (bcrypt)
- JWT Authentication
- Refresh Tokens
- HttpOnly Cookies
- RBAC
- Input Validation
- Helmet
- CORS
- Secure Headers

---

# 🐳 Development

Everything required for development will run inside Docker containers.

Services include:

- Backend
- Frontend
- MongoDB
- Mongo Express
- Redis _(Planned)_

No local MongoDB installation is required.

---

# 📚 Documentation

Documentation lives inside:

```
docs/
```

Planned documents:

```
Architecture.md

API.md

Database.md

Deployment.md

Coding-Standards.md

Learning/
```

---

# 🚧 Development Workflow

```
Create Feature

↓

Implement

↓

Lint

↓

Format

↓

Test

↓

Commit

↓

Review

↓

Merge
```

---

# 🌳 Git Workflow

Branch Naming

```
feature/auth

feature/users

feature/projects

fix/login

docs/readme
```

Commit Convention

```
feat:

fix:

refactor:

docs:

test:

chore:
```

Example

```
feat(auth): implement user registration

fix(jwt): handle expired tokens

docs: update authentication flow
```

---

# 📅 Roadmap

## Sprint 1

- Authentication
- User Module
- MongoDB
- JWT
- Refresh Tokens
- RBAC

---

## Sprint 2

- Workspace Module
- Organizations
- Projects

---

## Sprint 3

- Task Management
- Comments
- Activity Timeline

---

## Sprint 4

- Notifications
- Socket.io
- Redis

---

## Sprint 5

- Payments
- File Uploads
- Production Deployment

---

# 🎓 Learning Philosophy

FlowDesk is more than an application.

Every feature is implemented alongside a deep dive into the underlying concepts, ensuring that implementation is backed by understanding rather than memorization.

The project follows two parallel tracks:

1. **Learning Track** – Theory, internals, and architectural concepts.
2. **Coding Track** – Production implementation of those concepts.

---

# 📄 License

This project is currently intended for educational and portfolio purposes.
Future licensing will be determined as the project evolves.
