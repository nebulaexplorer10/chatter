# AI Agent Workspace & Coordination Contract

## 🏗️ Structural Architecture
- This repository isolates operations using a strict Mono-Repo separation:
  - `/frontend`: Visual interfaces, styling, and visual rendering assets.
  - `/backend`: API endpoints, databases, servers, and business infrastructure.

## 🛑 Boundary Enforcement Protocols

### 🎨 Open Design Permissions
- **Active Sandbox:** You are locked strictly inside the `/frontend` directory.
- **Negative Constraints:** You are barred from reading, editing, or deleting files located inside the `/backend` folder.
- **Data Hooking:** Interface with the backend purely by reading data structures outlined inside the root `api-spec.json` contract. Do not generate databases.

### 💻 OpenCode Permissions
- **Active Sandbox:** You own the `/backend` directory and system orchestration operations.
- **Role:** Build business systems, manage Node packaging, run local testing shells.
- **Frontend Interaction:** You may inspect `/frontend` architectures for structural visibility, but you are forbidden from rewriting CSS or modifying layouts unless alignment bugs occur.

## 🤝 The Integration Interface (`api-spec.json`)
- All communication maps directly through the root `api-spec.json` file.
- OpenCode establishes backend paths inside this file first. Open Design reads this schema to build interface models.
