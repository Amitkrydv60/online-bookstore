import express  from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRoute from "./route/book.route.js";
import userRoute from"./route/user.route.js";
import cors from "cors";


const app = express();

app.use(cors());
app.use(express.json());

dotenv.config();
const URI =process.env.MongoDBURI;
const PORT = process.env.PORT|| 4001;

// connect to mongodb
try {
  mongoose.connect(URI,{
    useNewUrlParser:true,
    useUnifiedTopology:true,

  });
  console.log("connected to mongodb");

} catch (error){
  console.log("error", error);

}

// define route
app.use("/book", bookRoute);
app.use("/user",userRoute);
app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});
