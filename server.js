const mongoose = require('mongoose')
const morgan = require('morgan')
const express = require('express')
require('dotenv').config();
const {connectDB} = require('./db/connection')
const bookRoutes = require('./routes/bookRoutes')

connectDB()



const app = express()
const PORT = 4000

app.use(express.json())

app.get('/', (req, res) => {
    res.send("Welcome to our book app! Make your self at home")
})

//Middleware
app.use("/books", bookRoutes)
app.use(morgan("dev"))

app.listen(PORT, ()=> {
    console.log(`Server is running on port: ${PORT}`)
})