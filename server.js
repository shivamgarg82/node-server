const express = require('express')
const app = express()
const bodyParser = require('body-parser')
app.use(bodyParser.json())
const db = require('./db')
const passport = require('./auth')



app.use(passport.initialize())



const logRequest = (req,res,next) => {
    console.log(`[${new Date()}] Request Made to : ${req.originalUrl}`)
 next()
}
const menuRouter = require('./routes/menurouter')
app.use('/person',passport.authenticate('local',{session:true}),logRequest,menuRouter)




app.listen(3000,()=>[
    console.log("server is active")
])