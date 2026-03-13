const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
    url:{
        type:String,
        require:true,
    },
    title:{
        type:String,
        require:true
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        require:true
    }
})

const musicPostModel = mongoose.model("music",musicSchema);
module.exports = musicPostModel;