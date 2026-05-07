import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
    title: { type: String },
    filepath: { type: String, required: true },
    description: { type: String },
    tagged: [],
    created_by : {type: mongoose.Schema.Types.ObjectId},
    deleted_at : {type : Date}
}, {
    timestamps: true
});

const Post = mongoose.model("Post", PostSchema);

export default Post;