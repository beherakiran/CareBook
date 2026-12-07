import mongoose from "mongoose";

const connectDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("MongoDb connected successfully");
        
    } catch (error) {
        console.log("MongoDB connection failed:" + error.message);
        throw error;
    }
}

export default connectDb;