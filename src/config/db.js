const mongoose = require('mongoose')



const mongoConnect = () => {
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Server is connected to DB Successfully");
    })
    .catch(err=>{
        console.log("MongoDB connection error",err);
        process.exit(1)
    })
}

module.exports = mongoConnect