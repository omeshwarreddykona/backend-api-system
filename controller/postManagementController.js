import services from "../services/postManagementService.js"



export default{

    uploadImage(req,res,next){
        services.uploadTheImage(req.file).then(result =>{
            res.json(result)
        }).catch(error =>{
            next(error)
        })
    },

    createPost(req,res,next){
        services.createAPost(req.body,req.user).then(result =>{
            res.json(result)
        }).catch(error =>{
            next(error)
        })
    },


    fetchAllPost(req,res,next){
        services.getAllPosts(req.query,req.user).then(result =>{
             if (result.length > 0) {
                res.set(result[0].headers || {});
                res.json(result[0].docs);
            }
            else {
                res.set({
                    "limit": req.query.limit ? req.query.limit : 1,
                    "page": req.query.page ? req.query.page : 1,
                    "total_count": 0,
                    "total_pages": 0
                });
            res.json(result)
            }
        }).catch(error =>{
            next(error)
        })
    },

    deletePost(req,res,next){
        services.deleteThePost(req.params,req.user).then(result =>{
            res.json(result)
        }).catch(error =>{
            next(error)
        })
    },

    addReaction(req,res,next){
        services.addReaction(req.body,req.user,req.params).then(result =>{
            res.json(result)
        }).catch(error =>{
            next(error)
        })
    },

addcomments(req,res,next){
    services.addcomments(req.body,req.user).then(result =>{
        res.json(result)
    }).catch(error =>{
        next(error)
    })
},

getAllComments(req,res,next){
 services.getAllComments(req.params).then(result =>{
    res.json(result)
 }).catch(error =>{
     next(error)
 })
},

deleteComments(req,res,next){
    services.deleteComments(req.params).then(result =>{
        res.json(result)
    }).catch(error =>{
        next(error)
    })
}
};

