import mongoose from "mongoose";

const connectionString = process.env.MONGODBURL as string;

export const connectDB = async ()=>{
    try {
        const res = await mongoose.connect(connectionString)
        console.log("Database Connected..");
    } catch (error) {
        console.log("Database Connectin Failed!!!");
        console.log(error);
    }
}