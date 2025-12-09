const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

async function testConnection() {
    try {
        const envPath = path.join(__dirname, '.env');
        const envContent = fs.readFileSync(envPath, 'utf8');
        const match = envContent.match(/MONGODB_URL=(.*)/);

        if (!match) {
            throw new Error("MONGODB_URL not found in .env");
        }

        const mongoUrl = match[1].trim();
        console.log("Attempting to connect to MongoDB...");
        // console.log("URL:", mongoUrl); // Don't log secrets if possible, or mask it

        await mongoose.connect(mongoUrl);
        console.log("Successfully connected to MongoDB!");
        await mongoose.disconnect();
    } catch (error) {
        console.error("Connection failed:", error);
    }
}

testConnection();
