import mongoose from "mongoose";

const LikesSchema = new mongoose.Schema({
    post_id : {type : mongoose.Schema.Types.ObjectId},
    user_id : {type : mongoose.Schema.Types.ObjectId},
    type : {type : String}
},{
    timestamps : true
});

const Likes = mongoose.model("Likes",LikesSchema);

export default Likes;