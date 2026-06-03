import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // បង្ខំឱ្យប្រើ Local URI តែម្តង ដោយមិនប្រើ process.env
    const conn = await mongoose.connect("mongodb://127.0.0.1:27017/chatify");
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};