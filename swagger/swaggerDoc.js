/**
 * @swagger
 * /post-upload:
 *   post:
 *     summary: Upload a post image
 *     description: Uploads an image file for a post. Only jpg, jpeg, png files are allowed and max size is 5MB.
 *     tags:
 *       - Post Management
 *
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - post
 *             properties:
 *               post:
 *                 type: string
 *                 format: binary
 *                 description: Image file to upload (jpg, jpeg, png)
 *
 *     responses:
 *       200:
 *         description: Image uploaded successfully
 *         content:
 *           application/json:
 *             example:
 *               code: 200
 *               message: Image uploaded successfully
 *               path: /uploads/170123456789-image.png
 *
 *       400:
 *         description: Bad request (invalid file type or size)
 *         content:
 *           application/json:
 *             examples:
 *               fileTooLarge:
 *                 value:
 *                   code: 400
 *                   message: File should not be greater than 5MB
 *               invalidType:
 *                 value:
 *                   code: 400
 *                   message: image/jpg,image/png,image/jpeg are only allowed
 *
 *       404:
 *         description: File not found
 *         content:
 *           application/json:
 *             example:
 *               code: 404
 *               message: file not found
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             example:
 *               code: 500
 *               message: Internal server error
 */


/**
 * @swagger
 * /create-post:
 *   post:
 *     summary: Create a new post
 *     description: Creates a post with title, filepath, description, and tagged users. Requires authentication.
 *     tags:
 *       - Post Management
 *
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - filepath
 *             properties:
 *               title:
 *                 type: string
 *                 example: My First Post
 *               filepath:
 *                 type: string
 *                 example: /uploads/170123456789-image.png
 *               description:
 *                 type: string
 *                 example: This is my first post description
 *               tagged:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["userId1", "userId2"]
 *
 *     responses:
 *       201:
 *         description: Post created successfully
 *         content:
 *           application/json:
 *             example:
 *               code: 201
 *               message: Post created successfully
 *
 *       400:
 *         description: Bad request (missing filepath)
 *         content:
 *           application/json:
 *             example:
 *               code: 400
 *               message: Please provide the filepath
 *
 *       401:
 *         description: Unauthorized (invalid or missing token)
 *         content:
 *           application/json:
 *             example:
 *               code: 401
 *               message: Unauthorized access
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             example:
 *               code: 500
 *               message: Internal server error
 */

 /**
  * @swagger
  * /get-all-post:
  *   get:
  *     summary: Get all posts with pagination and search
  *     tags:
  *       - Post Management
  *     security:
  *       - bearerAuth: []
  *     parameters:
  *       - in: query
  *         name: page
  *         schema:
  *           type: integer
  *         example: 1
  *       - in: query
  *         name: limit
  *         schema:
  *           type: integer
  *         example: 10
  *       - in: query
  *         name: search
  *         schema:
  *           type: string
  *         example: john
  *     responses:
  *       200:
  *         description: Posts fetched successfully
  *         content:
  *           application/json:
  *             example:
  *               [
  *                 {
  *                   "_id": "postId",
  *                   "title": "My Post",
  *                   "filepath": "/uploads/img.png",
  *                   "created_user": "John",
  *                   "isLiked": true
  *                 }
  *               ]
  *       500:
  *         description: Server error
  */

  /**
  * @swagger
  * /delete-post/{id}:
  *   delete:
  *     summary: Delete a post (only author can delete)
  *     tags:
  *       - Post Management
  *     security:
  *       - bearerAuth: []
  *     parameters:
  *       - in: path
  *         name: id
  *         required: true
  *         schema:
  *           type: string
  *         example: 64f123abc
  *     responses:
  *       200:
  *         description: Post deleted successfully
  *       400:
  *         description: Post already deleted
  *       422:
  *         description: Only author can delete post
  */

   /**
  * @swagger
  * /reaction:
  *   post:
  *     summary: Like or unlike a post
  *     tags:
  *       - Post Management
  *     security:
  *       - bearerAuth: []
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             type: object
  *             required:
  *               - type
  *               - post_id
  *             properties:
  *               type:
  *                 type: string
  *                 enum: [LIKE, DELETE_LIKE]
  *                 example: LIKE
  *               post_id:
  *                 type: string
  *                 example: 64f123abc
  *     responses:
  *       200:
  *         description: Reaction updated successfully
  *       422:
  *         description: Invalid or duplicate reaction
  */


    /**
  * @swagger
  * /comment:
  *   post:
  *     summary: Add a comment to a post
  *     tags:
  *       - Comment Management
  *     security:
  *       - bearerAuth: []
  *     requestBody:
  *       required: true
  *       content:
  *         application/json:
  *           schema:
  *             type: object
  *             required:
  *               - post_id
  *               - text
  *             properties:
  *               post_id:
  *                 type: string
  *                 example: 64f123abc
  *               text:
  *                 type: string
  *                 example: Nice post bro!
  *     responses:
  *       201:
  *         description: Comment added successfully
  *       400:
  *         description: Missing fields
  */



     /**
  * @swagger
  * /get-comment/{post_id}:
  *   get:
  *     summary: Get all comments for a post
  *     tags:
  *       - Comment Management
  *     security:
  *       - bearerAuth: []
  *     parameters:
  *       - in: path
  *         name: post_id
  *         required: true
  *         schema:
  *           type: string
  *         example: 64f123abc
  *     responses:
  *       200:
  *         description: Comments fetched successfully
  *       400:
  *         description: PostId not found
  */


      /**
  * @swagger
  * /delete-comment/{id}:
  *   delete:
  *     summary: Delete a comment
  *     tags:
  *       - Comment Management
  *     security:
  *       - bearerAuth: []
  *     parameters:
  *       - in: path
  *         name: id
  *         required: true
  *         schema:
  *           type: string
  *         example: 64f123abc
  *     responses:
  *       200:
  *         description: Comment deleted successfully
  *       400:
  *         description: Comment not found
  */


