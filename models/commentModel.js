import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
    post_id : {type : mongoose.Schema.Types.ObjectId},
    user_id : {type : mongoose.Schema.Types.ObjectId},
    text : {type : String},
    tagged :[],
    created_by : {type : String}
},{
        timestamps : true
});

const Comment = mongoose.model("Comment",CommentSchema);

export default Comment;