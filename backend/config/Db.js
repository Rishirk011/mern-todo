import mongoose from 'mongoose';

export const connectDb = async () => {
    if (!process.env.DATABASE_URL) {
        throw new Error("DATABASE_URL is not configured");
    }

    await mongoose.connect(process.env.DATABASE_URL);
    console.log("db connected successfully");
}


