const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const menuItem = new mongoose.Schema({
    name:{
        type:String
        },
     age:{
        type:Number
     },
     email:{
      type:String,
      unique:true,
     },
     work:{
      type:String,
      enum: ['chef','waiter','manager']
     },
     username:{
      type:String,
      required: true
     },
     password:{
      type: String,
      required: true
     }   
    
})

menuItem.pre('save' , async(next)=>{
   
   try{
      next()
   }catch(err){

   }
})

const menu = mongoose.model('menu',menuItem)

module.exports = menu