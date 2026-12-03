const mongo = require("mongoose");

const Connection = async ()=>{


    try{

       await mongo.connect(process.env.MongoURL);
        

       console.log("Mongodb Connected Succesfully!");




    }
    catch(error){

        console.log(`Mongo Db Error : ${error}`);


    }




}

module.exports = Connection ;