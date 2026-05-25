// ============================================
// server.js - Entry Point
// ============================================

// Load environment variables FIRST
import "dotenv/config";

// Import Express app
import app from "./src/app.js";

// Import DB connection
import connectDB from "./src/config/db.config.js";

// Use Render PORT or local fallback
const PORT = process.env.PORT || 5000;

// ============================================
// Start Server
// ============================================

const startServer = async () => {
  try {
    // Connect MongoDB
    await connectDB();

    // Start Express server
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`\n Server is running on port ${PORT}`);
      console.log(` Environment: ${process.env.NODE_ENV || "development"}`);
      console.log(` Server started successfully\n`);
    });

  } catch (error) {
    console.error(" Failed to start server:", error.message);
    process.exit(1);
  }
};

// Start app
startServer();
