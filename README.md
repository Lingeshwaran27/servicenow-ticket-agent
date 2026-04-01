# 🚀 ServiceNow Ticket Agent for Microsoft Copilot

A high-performance, enterprise-grade AI Agent that extends **Microsoft Copilot** to manage **ServiceNow** incidents using natural language. This project demonstrates full-stack expertise in building Declarative Agents, secure API integration with Microsoft Entra ID (OIDC), and robust backend orchestration.

---

## 🌟 Key Features
- **Natural Language Orchestration**: Create, retrieve, update, and delete ServiceNow tickets directly within the Microsoft Copilot chat interface.
- **Secure Authentication**: Implemented **OAuth 2.0 Authorization Code Flow** using Microsoft Entra ID (formerly Azure AD) for secure, identity-verified API access.
- **Dynamic Action System**: Uses advanced AI Plugin manifests and OpenAPI specifications to map user intent to real-time database operations.
- **Enterprise Integration**: Seamlessly connects to the ServiceNow REST API via a dedicated Node.js/Express orchestration layer.

---

## 🏗️ Architecture Overview

The system architecture is divided into three primary components:

### 1. The Declarative Agent (Microsoft 365)
Defined via a Microsoft Teams manifest, this layer provides the "AI brain" and user interface. It utilizes:
- **`manifest.json`**: Core app identity and permission definitions.
- **`ai-plugin.json`**: Definition of AI capabilities and runtime function mapping.
- **`instruction.txt`**: Prompt engineering to define the agent's persona and logic flow.

### 2. The Orchestration Layer (Node.js & Express)
A specialized backend server that acts as the bridge between Copilot and ServiceNow.
- **Token Validation**: Uses `jwt-validate` to verify Entra ID tokens, ensuring every request is signed and comes from a verified Microsoft user.
- **Dynamic Routing**: Maps RESTful commands to ServiceNow Table API calls.
- **Request Personalization**: Automatically injects user identity into ticket descriptions using JWT payload data.

### 3. ServiceNow Integration
Connects to the ServiceNow developer instance using the **Table API**, allowing for granular Incident management (INC) records.

---

## 💻 Tech Stack
- **Languages**: JavaScript (Node.js)
- **Framework**: Express.js
- **API Spec**: OpenAPI 3.0 (YAML)
- **Security**: Microsoft Entra ID (OAuth 2.0 / OIDC), JSON Web Tokens (JWT), Basic Auth (ServiceNow)
- **Dev Tools**: Teams Toolkit, VS Code, Dev Tunnels, Axios

---

## 🚀 How to Run Locally

### 1. Prerequisites
- Node.js installed.
- A ServiceNow Developer Instance.
- A Microsoft 365 Developer Tenant.

### 2. Backend Setup
1. Navigate to the `sn-ticket-agent` directory.
2. Create a `.env` file based on the environment structure:
   ```env
   SN_INSTANCE_URL=https://devXXXXX.service-now.com
   SN_USERNAME=admin
   SN_PASSWORD=your_password
   AAD_APP_CLIENT_ID=your_azure_client_id
   AAD_APP_TENANT_ID=your_azure_tenant_id
   ```
3. Install dependencies and start the server:
   ```bash
   npm install
   npm run dev
   ```

### 3. Copilot Agent Setup
1. Launch **VS Code** with the **Teams Toolkit** extension.
2. Ensure you have an active **Dev Tunnel** running on port 3000.
3. Update the `servers.url` in `appPackage/apiSpecificationFile/openapi.yaml` with your tunnel URL.
4. Use the Teams Toolkit to "Provision" and "Preview" the app in Copilot.

---

## 📈 Portfolio Impact
This project showcases a developer's ability to handle **complex authentication scenarios**, **API contract design (OpenAPI)**, and **Enterprise AI integration**. It solves a real-world business problem: reducing the friction of administrative tasks by enabling chat-based incident management.

---

## 📄 License
This project is for portfolio and demonstration purposes. All rights to ServiceNow and Microsoft Copilot APIs belong to their respective owners.
