const app = require("./src/app");
const mongoose = require("mongoose");
require('dotenv').config();
const dbURI=process.env.DATABASE_URI;

function connectToDb(){
    mongoose.connect(
      dbURI
    ).then(()=>{
        console.log("Connected to Database");
        
    })
}
connectToDb()
app.listen(3000, () => {
  console.log("server is running on port no 3000");
});

//start the server
//connect with the database
