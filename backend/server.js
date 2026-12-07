const express = require("express");
const dotenv = require("dotenv");
const connectdb = require("./config/db.js");
const cors = require("cors");
const path = require("path");

dotenv.config();



const app = express();
app.use(cors(
   {
    origin:"http://localhost:5173"
   } 
));


app.use(express.json());

connectdb();

app.use('/api/student',require("./routes/routes.js"));
app.use("/uploads",express.static(path.join(__dirname,'uploads')));

app.listen(5000,()=>{

    console.log("server is running perfectly");
});

