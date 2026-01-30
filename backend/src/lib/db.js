import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    if(!ENV.DB_URL){
      throw new Error("DB URL is not defined in environment variables");
    }
    const conn = await mongoose.connect(ENV.DB_URL, {
      dbName: "dev_proj",
      authSource: "admin",
    });
    console.log("MongoDB connected:", conn.connection.host);
  } catch (error) {
    console.error("MongoDB failed:", error.message);
    process.exit(1);
  }
};
