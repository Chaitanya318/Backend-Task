import dotenv from "dotenv";
dotenv.config();
import app from "./src/app.js";
import connectDB from "./src/configs/db.js";

const port = process.env.PORT;

connectDB();
app.listen(port,()=>{
    console.log(`server is running on http://localhost:3000`);
});