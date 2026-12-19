
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.log("Connection failed:", error.name);

        if (error.reason?.servers) {
            for (const [address, server] of error.reason.servers) {
                console.log("\nServer:", address);
                console.log("Server type:", server.type);
                console.log("Server error:", server.error?.message || "None");
            }
        }

        process.exit(1);
    }
};

module.exports = connectDB;

