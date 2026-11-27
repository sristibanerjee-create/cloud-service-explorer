
const express = require('express');
const path = require('path');

const app = express();

// Configure server port
const PORT = process.env.PORT || 8080;

// Serve frontend files locally
app.use(express.static('public'));

// Homepage route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API 1: Cloud Services
app.get('/api/services', (req, res) => {
    res.json([
        {
            serviceId: 1,
            serviceName: "Amazon EC2",
            category: "IaaS",
            pricingModel: "Pay-as-you-go"
        },
        {
            serviceId: 2,
            serviceName: "AWS Lambda",
            category: "PaaS",
            pricingModel: "Pay-per-request"
        },
        {
            serviceId: 3,
            serviceName: "Amazon S3",
            category: "IaaS",
            pricingModel: "Pay-per-storage"
        },
        {
            serviceId: 4,
            serviceName: "Google Cloud Run",
            category: "PaaS",
            pricingModel: "Pay-per-use"
        }
    ]);
});

// API 2: System Status
app.get('/api/status', (req, res) => {
    res.json({
        status: "Operational",
        developer: "Sristi Banerjee",
        environment: "Cloud PaaS"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Cloud Catalog server running on port ${PORT}`);
});
