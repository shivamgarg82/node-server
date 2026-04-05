const express = require('express')
const router = express.Router()
const menu = require('./../models/menu');
const { findByIdAndUpdate, findByIdAndDelete } = require('moongose/models/user_model');
const Generatetoken = require('../jwt')

router.get("a", async (req, res) => {
  try {
    const dat = await menu.find();

    res.status(200).json(dat);
    console.log("data fetched");
  } catch (err) {
    res.status(409);
    console.log("server error");
  }
});

router.post("/",async (req, res) => {
  try {
    const data = req.body;
    const newmenu = new menu(data);

    const response = await newmenu.save();
    console.log()
    const token = Generatetoken(response.id)
    console.log('token')
    res.status(200).json(newmenu);
    console.log("data send");
  } catch (err) {
    console.log(err);
    res.status(499).json(response);
  }
});
router.get("/:work", async(req, res) => {
  try {
    const work = req.params.work;
    if (work == 'chef' || work == "manager" || work == "waiter") {
      const d = await menu.find({ work: work });
      res.status(200).json(d);
      console.log("response fetched");
    } else {
      res.status(494).json({ error: "invalid work type" });
    }
  } catch (err) {
    console.log(err);
    res.status(499);
  }
});
router.put('/:id',async(req,res)=>{
    try{
        const data = req.params.id
        const menuUp = req.body
        

        const update = await menu.findByIdAndUpdate(data,menuUp,{
          new : true,
          useValidator : true,
        })
        console.log("data update")
        res.status(200).json(update)
    }catch(err){
        console.log(err)
        res.status(499)
    }
})

router.delete('/:id',async(req,res)=>{
   try{
    const data = req.params.id

    const delet = await  menu.findByIdAndDelete(data)

console.log("data delete")
res.status(200).json(delet)
}catch(err){
    console.log(err)
    res.status(499)
}
})
module.exports = router