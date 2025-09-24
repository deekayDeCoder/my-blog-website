require('dotenv').config()
const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const PORT = process.env.PORT || 4000
const connectionString = process.env.CONNECTION_STRING
const {router} = require('./router')
const {connectToDB} = require('./db')

/******Connecting to Database*/ 

connectToDB(connectionString)
.then(()=>{
    console.log('DataBase Connected Successfull')
})
.catch((error) =>{
    console.log(error.message)
})

/**Initializing middlewares**/ 

app.use(express.json())
app.use(router)

 

app.listen(PORT, ()=> console.log(`Server Listening On Port : ${PORT}`))