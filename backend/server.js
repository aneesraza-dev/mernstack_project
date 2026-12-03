const express = require("express");
const dotenv = require("dotenv");
const connectdb = require("./config/db.js");
const cors = require("cors");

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

app.listen(5000,()=>{

    console.log("server is running perfectly");
});