import express from "express"
import mongoose from "mongoose";
import todoRouter from "./routes/todo.route.js"
import cors from 'cors'

const app = express();

//middlewares
app.use(express.json())
app.use(cors())


//db connection

 const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb://127.0.0.1:27017/todoApp");

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection failed:");
    console.error(error.message);
    process.exit(1);   // stops app if DB fails
  }
};

connectDB();



//use routes
app.use('/api', todoRouter);



///server
app.listen(8000,()=>{
    console.log(`server is running on port 8000`);  
})