import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/adaptive_learning');
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database Error] ${error.message}`);
    // Don't kill process in dev mode if MongoDB is not yet running locally
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
};

