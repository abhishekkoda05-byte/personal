const mongoose = require("mongoose");
require("dotenv").config();

async function connectDb(){
   try{
      await mongoose.connect(process.env.mongoose);
    console.log("mongodb connected successfullyuu");
   }catch(error){
    console.log(error.message)
   }
};

module.exports = connectDb;