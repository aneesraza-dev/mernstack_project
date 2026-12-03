const studentmodel = require("../models/StudentModel.js");

const index = async (req, res) => {

    try {

        const student = await studentmodel.find();




        return res.json(
            {
                "status": 200,
                "message": "Data Fetched Successfully",
                "data": student
            }
        );
    }
    catch (e) {
        return res.json(
            {
                "status": 500,
                "message": e.message,
                "data": student == null ?? []
            }
        );
    }
}


const create = async (req, res) => {
    try {


        const { fullname, email, age, profileimage } = req.body;


        const student = studentmodel.create({
            fullname,
            email,
            age,
            profileimage
        });


        if (!student) {
            res.json({
                "status": 500,
                "message": "Internal Server Error :" + student
            });

        }

        res.json({
            "status": 200,
            "message": "data Added Successfully"
        });



    }
    catch (error) {
        res.json({
            "status": 404,
            "message": error
        });
    }
}
const edit = async (req, res) => {
    try {
        const filterstudent = await studentmodel.find(req.params.id);
        return res.json(
            {
                "status": 200,
                "message": "Data Fetched Successfully",
                "data": filterstudent
            }
        );
    }
    catch (error) {
        res.json({
            "status": 404,
            "message": error
        });
    }
}


module.exports = { index, create, edit };