const express = require("express");

const router =  express.Router();


const {index,create,edit} = require("../controllers/StudentController.js");

router.get("/",index);
router.post("/create",create);
router.get("/edit/:id",edit);





module.exports = router;