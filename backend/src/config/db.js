import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);
        console.log("Connect mongoDb Complete !");    
    } catch (error) {
        console.error('Connect mongoDB fail !', error);
        process.exit(1);
    }
}