const multer = require("multer");
const path = require("path");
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

        const imagedata = multer.diskStorage({
            destination: (req, file, cb) => {
                cb(null, "uploads/images/");
            },

            filename: (req, file, cb) => {
                const filename = Date.now() + path.extname(file.originalname);
                cb(null, filename);
            }
        });

        const upload = multer({ storage: imagedata }).single("profileimage");

        upload(req, res, async (error) => {

            try {

                if (error) {
                    return res.json({
                        status: 400,
                        message: "Image Error: " + error.message
                    });
                }

                const { fullname, email, age } = req.body;

                const filenames = req.file
                    ? "uploads/images/" + req.file.filename
                    : "";

                const student = await studentmodel.create({
                    fullname,
                    email,
                    age,
                    profileimage: filenames
                });

                return res.json({
                    status: 200,
                    message: "Data Added Successfully",
                    data: student
                });

            }
            catch (error) {
                return res.json({
                    status: 500,
                    message: error.message
                });
            }

        });

    }
    catch (error) {
        return res.json({
            status: 500,
            message: error.message
        });
    }
};
const edit = async (req, res) => {
    try {
        const filterstudent = await studentmodel.findById(req.params.id);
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


const updateaction = async (req, res) => {
    try {
        const { fullname, email, age, profileimage } = req.body;

        const student = await studentmodel.findByIdAndUpdate(req.params.id, {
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
            "message": "Data Updated Successfully"
        });

    }
    catch (error) {
        console.error("error: " + error);
    }
}

const deleteaction = async (req, res) => {

    try {
        const student = await studentmodel.findByIdAndDelete(req.params.id);

        return res.json(
            {
                "status": 200,
                "message": "Data Deleted Successfully"
            }
        );


    }
    catch (error) {
        console.error("error :" + error);
    }
}


module.exports = { index, create, edit, deleteaction, updateaction };