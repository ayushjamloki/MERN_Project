import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: "FixMate",
  });

  console.log("MongoDB Connected Successfully!");
};

export default connectDB;
