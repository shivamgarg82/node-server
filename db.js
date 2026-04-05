const mongoose = require('mongoose')
 
const mongoUrl = 'mongodb://localhost:27017/people'

mongoose.connect(mongoUrl,{}
)

const db = mongoose.connection

db.on('connected',()=>{
    console.log("connected to mongodb server")
})

db.on('error',()=>{
    console.log('mongodb internal server error')
})

db.on('disconnected',()=>{
    console.log('disconnected to mongodb server')
})
module.exports = db