import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    return conn;
  } catch (error) {
    
    throw error; // important
  }
};

export default connectDB;