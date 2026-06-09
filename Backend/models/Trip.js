const mongoose = require("mongoose");


const tripSchema = new mongoose.Schema({


    destination:{
        type:String,
        required:true
    },


    budget:{
        type:Number,
        required:true
    },


    category:{
        type:String
    },


    status:{
        type:String
    },


    startDate:{
        type:String
    },


    endDate:{
        type:String
    },


    notes:{

    type:String

},


userId:{

    type:String,

    required:true

}


});


module.exports =
mongoose.model(
    "Trip",
    tripSchema
);