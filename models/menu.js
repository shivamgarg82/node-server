const mongoose = require('mongoose')

const menuItem = new mongoose.Schema({
    name:{
        type:String
        },
     age:{
        type:Number
     },
     email:{
      type:String,
      unique :true,
     },
     work:{
      type:String,
      enum: ['chef','waiter','manager']
     }   
    
})

const menu = mongoose.model('menu',menuItem)

module.exports = menu