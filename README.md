# CloudHub – Enterprise Cloud Service Directory

## About the Project

CloudHub is a web-based cloud service directory built with Node.js and Express.js. It offers users a centralized platform to view available cloud services and check the operational status of the application through dedicated REST API endpoints.

The project demonstrates basic backend development, frontend integration, and deployment of a web application.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Server-side runtime |
| Express.js | Backend framework |
| HTML5 | Webpage structure |
| CSS3 | User interface styling |
| JavaScript | Interactive functionality |

## Key Functionalities

- **Cloud Service Directory:** Displays information about the available enterprise cloud services.
- **REST API Integration:** Makes cloud service information accessible through an API.
- **Application Health Check:** Provides an endpoint to monitor application status.
- **Flexible Deployment:** Supports execution in both local and hosted environments.

## Directory Layout

```text
cloud-catalog/
│
├── public/
│   └── index.html
│
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── server.js
└── vercel.json
```

## Understanding Port Configuration

The application uses port 8080 as its default port during local development through the configuration `process.env.PORT || 8080`. Developers can access the locally running application using `http://localhost:8080`.

The environment variable `process.env.PORT` allows the application to use a port supplied by the hosting environment. When deployed on Vercel, the platform manages production execution and routing instead of requiring a fixed local port. This configuration allows the same application code to work in different environments without manually changing the port settings.

## REST API Reference

The application provides the following REST API endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/services` | Returns the available cloud services in JSON format. |
| GET | `/api/status` | Returns application health and status information. |

### API Usage

**1. Cloud Services API**

```text
http://localhost:8080/api/services
```

This endpoint retrieves information about the cloud services available in the catalog.

**2. Application Status API**

```text
http://localhost:8080/api/status
```

This endpoint checks the operational status of the application.

## Running the Project Locally

Follow these steps to run the application:

**Step 1:** Install Node.js on your system.

**Step 2:** Open the project folder in VS Code.

**Step 3:** Open the terminal and install the required dependencies.

```bash
npm install
```

**Step 4:** Start the application.

```bash
node server.js
```

**Step 5:** Open the following address in your browser.

```text
http://localhost:8080
```

## Deployment

The application is configured for deployment using Vercel. The `vercel.json` file contains the deployment configuration, while the Express application handles incoming requests and API operations.

## Project Information

**Project Name:** CloudHub – Enterprise Cloud Service Directory

**Developer:** Sristi Banerjee

**GitHub Username:** sristibanerjee-create

**Roll Number:** 2648060

**GitHub Repository:** https://github.com/sristibanerjee-create/cloud-service-explorer
