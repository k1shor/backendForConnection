const mongoose = require('mongoose')


mongoose.connect(process.env.MONGODB_COMPASS)
    .then(() => {
        console.log("DATABASE CONNECTED SUCCESSFULLY")
    })
    .catch((error) => {
        console.log(error)
    })