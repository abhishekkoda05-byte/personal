const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());
const router = require("./routes/auth");
const connectDb = require("./db/db");
const cloudinary = require("./cloudinary");

async  function connect(){
 await connectDb();
 app.use("/api", router);

 app.listen(3000, () => {
    console.log("server running at port 3000")
  ; })
};


connect();