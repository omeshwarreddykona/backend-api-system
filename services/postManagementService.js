import Likes from "../models/likeModel.js";
import Post from "../models/postModel.js";
import Comment from "../models/commentModel.js";
import { ObjectId } from "mongodb";


export default {
    async uploadTheImage(file) {
        try {
            if (!file) {
                return { code: 404, message: "file not found" };
            }
            const fileSizeInBytes = file.size;
            const fileSizeInMegabytes = fileSizeInBytes / (1024 * 1024);
            if (fileSizeInMegabytes > 5) {
                return { code: 400, message: "File should not be graterthan 5MB" };
            }
            const allowedTypes = ["image/jpg", "image/png", "image/jpeg"];
            if (!allowedTypes.includes(file.mimetype)) {
                return { code: 400, message: "image/jpg,image/png,image/jpeg are only allowed" };
            }
            const imagePath = "/uploads/" + file.filename;
            return {
                code: 200,
                message: "Image uploaded successfully",
                path: imagePath
            };
        } catch (error) {
            console.error("Upload error:", error);
            return { code: 500, message: error.message };
        }
    },

    async createAPost(body, user) {
        try {
            const filepath = body.filepath;
            if (!filepath) {
                throw { code: 400, message: "Please provide the filepath" }
            }
            let createUserPost = await Post.create({
                title: body.title,
                filepath: filepath,
                description: body.description,
                tagged: body.tagged,
                created_by: user._id
            })
            if (createUserPost) {
                return { code: 201, message: "Post created successfully" }
            }
        } catch (error) {
            console.log(error);
            throw { code: 500, message: error.message }
        }
    },

    async getAllPosts(query, user) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const skip = (page - 1) * limit;
        const search = query.search?.trim();
        try {
            const filter = { deleted_at: { $exists: false } };
            if (search) {
                filter.$or = [
                    { created_by: { $regex: search, $options: "i" } },
                    { title: { $regex: search, $options: "i" } }
                ];
            }
            let result = await Post.aggregate([
                { $match: filter },
                {
                    $lookup: {
                        from: 'users',
                        localField: 'created_by',
                        foreignField: '_id',
                        as: 'user_details'
                    }
                },
                { $unwind: "$user_details" },
                {
                    $project: {
                        title: 1,
                        filepath: 1,
                        description: 1,
                        tagged: 1,
                        created_by: 1,
                        createdAt: 1,
                        created_user: "$user_details.name",
                        created_user_img: "$user_details.profileImage",

                    }
                },
                {
                    $lookup: {
                        from: "likes",
                        let: { post_id: "$_id", user_id: new ObjectId(user._id) },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$post_id", "$$post_id"] },
                                            { $eq: ["$user_id", "$$user_id"] }
                                        ]
                                    }
                                }
                            }
                        ],
                        as: "likedData"
                    }
                },
                //     $lookup: {
                //         from: "users",
                //         localField: "likedData.user_id",
                //         foreignField: "_id",
                //         as: "likedUsers"
                //     }
                // },
                // {
                //     $addFields: {
                //         likedData: "$likedUsers.name"
                //     }
                // }, {
                //     $project: {
                //         likedUsers: 0  
                //     }
                // },
                {
                    $addFields: {
                        isLiked: { $gt: [{ $size: "$likedData" }, 0] }
                    }
                },
                {
                    $project: {
                        title: 1,
                        filepath: 1,
                        description: 1,
                        tagged: 1,
                        created_by: 1,
                        createdAt: 1,
                        created_user: "$user_details.name",
                        created_user_img: "$user_details.profileImage",
                        isLiked: 1
                    }
                },
                { $group: { _id: null, docs: { $push: "$$ROOT" }, totalcount: { $sum: 1 } } },
                { $unwind: '$docs' },
                { $sort: { "docs._id": -1 } },
                { $skip: skip },
                { $limit: limit },
                {
                    $group: {
                        _id: null,
                        docs: { $push: '$docs' },
                        headers: {
                            $first: {
                                total_count: '$totalcount',
                                total_pages: {
                                    $ceil: {
                                        $divide: ['$totalcount', limit]
                                    }
                                },
                                current_page: page,
                                limit: limit
                            }
                        }
                    }
                }
            ]).exec();
            return result;
        } catch (error) {
            return { code: 500, message: error.message }
        }
    },

    async deleteThePost(params, user) {
        try {
            const id = params.id;
            if (!id) {
                return { code: 404, message: "Post id not found" }
            }
            let findpost = await Post.findOne({ _id: new ObjectId(id) });
            if(!findpost){
                return {code : 404, message:"Post not found"}
            }
            if(findpost.deleted_at){
                return {code:400 , message:"Post already deleted"}
            }
            if (findpost.created_by.toString() == user._id.toString()) {
                let deleteThePost = await Post.updateOne({ _id: new ObjectId(id) }, { $set: { deleted_at: new Date() } })
                if (deleteThePost) {
                    return { code: 200, message: "Post deleted successfully" }
                }
            } else {
                return { code: 422, message: "Unable to delete post,Author only need to delete" }
            }
        } catch (error) {
            throw { code: 500, message: error.message }
        }
    },


    async addReaction(body, user) {
        try {
            const validTypes = ["LIKE", "DELETE_LIKE"];

            if (!body.type || !validTypes.includes(body.type)) {
                return { code: 400, message: "Invalid type" };
            }
            if (body.type === "LIKE") {
                const post_id = body.post_id;
                if (!post_id) {
                    throw { code: 422, message: "post_id is required" }
                }
                let findReaction = await Likes.findOne({ post_id: new ObjectId(post_id), user_id: new ObjectId(user._id) });

                if (findReaction) {
                    return { code: 422, message: "User already reacted for this post" }
                }
                let createReaction = await Likes.create({
                    post_id: post_id,
                    user_id: user._id
                });
                let totalCount = await Likes.countDocuments({ post_id: new ObjectId(post_id) })
                let reaction_employes = await this.userAggregation(post_id);
                if (createReaction) {
                    return { code: 200, message: "You liked the post", totalCount, reaction_employes }
                }
            } else if (body.type === "DELETE_LIKE") {
                let findReaction = await Likes.findOne({ post_id: new ObjectId(body.post_id), user_id: new ObjectId(user._id) });
                if (!findReaction) {
                    return { code: 422, message: "Post was not avilable to delete" }
                }

                if (findReaction) {
                    let deleteLike = await Likes.deleteOne({ post_id: new ObjectId(body.post_id), user_id: new ObjectId(user._id) });
                    if (deleteLike) {
                        let reaction = await Likes.countDocuments({ post_id: new ObjectId(body.post_id) });
                        let reaction_employes = await this.userAggregation(body.post_id)
                        if (reaction) {
                            return { code: 200, message: "Like is deleted", total_likes: reaction, reaction_employes: reaction_employes }
                        }
                    }
                }
            }
        } catch (error) {
            console.log(error)
            throw { code: 500, message: error.message }
        }
    },
    async userAggregation(post_id) {
        return await Likes.aggregate([
            { $match: { post_id: new ObjectId(post_id) } },
            {
                $project: {
                    _id: 0,
                    user_id: 1
                }
            },
            {
                $lookup: {
                    from: 'users',
                    localField: 'user_id',
                    foreignField: '_id',
                    as: 'user_details'
                }
            },
            { $unwind: "$user_details" },
            {
                $project: {
                    user_id: 1,
                    username: "$user_details.name",

                }
            },
            { $sort: { user_id: -1 } }
        ]);
    },



    async addcomments(body, user) {
        try {
            const post_id = body.post_id;
            const text = body.text;
            if (!post_id) {
                throw { code: 400, message: "postId is required" }
            }
            if (!text) {
                throw { code: 400, message: "enter the text" }
            }
            let createComment = await Comment.create({
                post_id: post_id,
                user_id: user._id,
                text: text,
                created_by: user.username
            })
            if (createComment) {
                return { code: 201, message: "You commented to the post" }
            }
        } catch (error) {
            throw { code: 500, message: error.message }
        }
    },

    async getAllComments(params) {
        try {
            const post_id = params.post_id;
            if (!post_id) {
                return { code: 400, message: "PostId is not found" }
            }
            let findPost = await Post.findOne({ _id: new ObjectId(post_id) });
            if (findPost) {
                let filter = { post_id: new ObjectId(post_id), deleted_at: { $exists: false } };
                let result = await Comment.aggregate([
                    { $match: filter },
                    {
                        $lookup: {
                            from: 'users',
                            localField: 'created_by',
                            foreignField: '_id',
                            as: 'user_details'
                        }
                    },
                    { $unwind: { path: "$user_details", preserveNullAndEmptyArrays: true } },
                    {
                        $project: {
                            _id: 1,
                            text: 1,
                            tagged: 1,
                            user_id: 1,
                            createdAt: 1,
                            created_by: 1,
                            created_user_img: "$user_details.profileImage",
                        }
                    },
                    { $sort: { "createdAt": -1 } }
                ]);
                if (result) {
                    return { code: 200, message: "Data fetched successfully", data: result }
                }
            }
        } catch (error) {
           throw error.code ? error : { code: 500, message: error.message }
        }
    },

    async deleteComments(params) {
        try {
            let id = params.id;
            if (!id) {
                return { code: 400, message: "id not found" }
            }
            let findComment = await Comment.findOne({ _id: new ObjectId(id) })
            if (findComment) {
                let deleteComment = await Comment.deleteOne({ _id: new ObjectId(id) })
                if (deleteComment) {
                    return { code: 200, message: "comment deleted successfully" }
                }
            }
        } catch (error) {
            throw { code: 500, message: error.message }
        }
    }
};