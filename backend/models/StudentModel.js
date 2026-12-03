const { default: mongoose } = require("mongoose");
const mongo = require("mongoose");


const studentStructure = new mongoose.Schema(
    {

        fullname:{
            type:String,
            required:true,
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true
        },
        age:{
            type:Number,
            required:true
        },
        profileimage:{
            type:String
        }




    }
);


const Student = mongoose.model("Student",studentStructure);


module.exports = Student;