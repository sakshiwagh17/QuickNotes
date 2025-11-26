import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Mongodb connected successfully!");
    } catch (error) {
        console.log("Error in connecting DB!");
        process.exit(1); //Exit with failure
    }
}