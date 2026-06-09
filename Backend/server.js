const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt =
require("bcrypt");
require("dotenv").config();


const Trip = require("./models/Trip");
const User = require("./models/User");


const app = express();


app.use(cors());
app.use(express.json());




// DATABASE CONNECTION


mongoose.connect(process.env.MONGO_URL)

.then(()=>{

    console.log("MongoDB Connected");

})

.catch((error)=>{

    console.log(error);

});





// TEST


app.get("/",(req,res)=>{


    res.send("Backend Running");


});








// REGISTER USER


app.post("/register",async(req,res)=>{


try{


const existingUser =
await User.findOne({

email:req.body.email

});



if(existingUser){


return res.json({

message:"User already exists"

});


}




const newUser =
new User({


name:req.body.name,


email:req.body.email,


password:req.body.password


});




await newUser.save();




res.json({

message:"Registration Successful"

});




}


catch(error){



res.status(500).json({

message:"Registration Failed"

});


}



});










// LOGIN USER


app.post("/login",async(req,res)=>{


try{


const user =
await User.findOne({

email:req.body.email

});




if(!user){


return res.json({

message:"User not found"

});


}




if(user.password !== req.body.password){


return res.json({

message:"Invalid Password"

});


}




res.json({


message:"Login Successful",


user:user


});




}



catch(error){


res.status(500).json({

message:"Login Failed"

});


}



});











// ADD TRIP


app.post("/addTrip",async(req,res)=>{


try{


const newTrip =
new Trip({



destination:req.body.destination,


budget:req.body.budget,


category:req.body.category,


status:req.body.status,


startDate:req.body.startDate,


endDate:req.body.endDate,


notes:req.body.notes,


userId:req.body.userId



});




await newTrip.save();




res.status(201).json({

message:"Trip Added Successfully"

});




}



catch(error){



console.log(error);



res.status(500).json({

message:error.message

});



}



});










// GET USER TRIPS


app.get("/trips",async(req,res)=>{


try{



const trips =
await Trip.find({

userId:req.query.userId

});




res.status(200).json(trips);



}



catch(error){



res.status(500).json({

message:"Error fetching trips"

});



}



});










// DELETE TRIP


app.delete("/deleteTrip/:id",async(req,res)=>{


try{



await Trip.findByIdAndDelete(

req.params.id

);




res.json({

message:"Trip Deleted Successfully"

});




}



catch(error){



res.status(500).json({

message:"Delete Failed"

});



}



});









// UPDATE TRIP


app.put("/updateTrip/:id",async(req,res)=>{


try{



const updatedTrip =
await Trip.findByIdAndUpdate(


req.params.id,


{


destination:req.body.destination,


budget:req.body.budget,


category:req.body.category,


status:req.body.status,


startDate:req.body.startDate,


endDate:req.body.endDate,


notes:req.body.notes



},



{

new:true

}



);




res.json({

message:"Trip Updated Successfully",


data:updatedTrip


});





}




catch(error){



res.status(500).json({

message:"Update Failed"

});



}




});









// SERVER


app.listen(5000,()=>{


console.log(
"Server running on port 5000"
);


});