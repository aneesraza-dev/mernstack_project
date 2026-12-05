const express = require("express");

const router =  express.Router();


const {index,create,edit,deleteaction,updateaction} = require("../controllers/StudentController.js");

router.get("/",index);
router.post("/create",create);
router.get("/edit/:id",edit);
router.put("/update/:id",updateaction);
router.delete("/delete/:id",deleteaction);





module.exports = router;