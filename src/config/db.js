import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB);
    console.log("MongoDB connectat");
  } catch (err) {
    console.log("ERROR AL CONECTARSE A MONGO DB: ", err.message);
    process.exit(1);
  }
};

export default connectDB;
