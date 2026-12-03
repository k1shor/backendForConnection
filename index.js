// importing dependencies
const express = require('express')
require('dotenv').config()
require('./database/connection')

const TR = require('./routes/testRoutes')
const CategoryRoutes = require('./routes/CategoryRoutes')


// creating instance of express
const app = express()

// middleware
app.use(express.json())


// setting up the port
const PORT = process.env.PORT

// setting up routes
app.use('/api',TR)
app.use('/api', CategoryRoutes)


// starting the server
app.listen(PORT, () => {
    console.log(`SERVER is running at port ${PORT}`)
})