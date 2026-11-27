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