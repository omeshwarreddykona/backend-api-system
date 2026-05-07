/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * /empty:
 *   get:
 *     summary: Download a sample Excel file
 *     description: Returns a static Excel file with sample user data
 *     tags:
 *       - Excel Export
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Excel file downloaded successfully
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       500:
 *         description: Server error
 */

 /**
 * @swagger
 * /userDocument:
 *   get:
 *     summary: Export all users to Excel
 *     description: Downloads an Excel file containing all active users
 *     tags:
 *       - Excel Export
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users Excel file downloaded successfully
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       500:
 *         description: Server error
 */

 /**
 * @swagger
 * /postExcelDocument:
 *   get:
 *     summary: Export all posts to Excel
 *     description: Downloads an Excel file containing all posts
 *     tags:
 *       - Excel Export
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Posts Excel file downloaded successfully
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       500:
 *         description: Server error
 */

 /**
 * @swagger
 * /like-Export:
 *   get:
 *     summary: Export likes data to Excel
 *     description: Downloads Excel file containing likes with user and post details (aggregation based)
 *     tags:
 *       - Excel Export
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Likes Excel file downloaded successfully
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *       500:
 *         description: Server error
 */