import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://rashidromana05_db_user:VVjWTihKWksDa7sM@cluster0.nqmfy9o.mongodb.net/");
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("DB connection failed", error);
    process.exit(1);
  }
};



export default connectDB;