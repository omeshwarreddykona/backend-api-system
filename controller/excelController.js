import exceljs from "exceljs";
import User from "../models/userModel.js";
import Post from "../models/postModel.js";
import Likes from "../models/likeModel.js";
import services from "../services/excelManagementService.js"



export default {

   async emptyExcelDownload(req, res, next) {
    try {
        const workbook = await services.emptyExport();

        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        res.setHeader(
            "Content-Disposition",
            "attachment; filename=users.xlsx"
        );

        await workbook.xlsx.write(res);

        res.end();
    } catch (error) {
        next(error);
    }
},

    async userExcelDocument(req, res) {
        try {
            let userExcel = await User.find({
                $or: [
                    { deleted_at: null },
                    { deleted_at: { $exists: false } }
                ]
            }).lean();
            let workbook = new exceljs.Workbook();
            let sheet = workbook.addWorksheet("userExcel");

            sheet.columns = [
                { header: "S.NO", key: "sno", width: 10 },
                { header: "Name", key: "name", width: 25 },
                { header: "Email", key: "email", width: 35 },
                { header: "CreatedAt", key: "created_at", width: 35 }
            ];

            userExcel.forEach((user, index) => {
                sheet.addRow({
                    sno: index + 1,
                    name: user.name,
                    email: user.email,
                    created_at: user.createdAt ? new Date(user.createdAt).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata"
                    })
                        : ""
                });
            });

            res.setHeader(
                "Content-Type",
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            );

            res.setHeader(
                "Content-Disposition",
                `attachment; filename=users_${Date.now()}.xlsx`
            );

            await workbook.xlsx.write(res);

            return res.end();
        } catch (error) {
            return res.status(500).json({ success: false, message: error.message })
        }
    },

    async PostExcelDocument(req, res) {
        try {
            let posts = await Post.find({
                $or: [
                    { deleted_at: null },
                    { deleted_at: { $exists: false } }]
            });

            let workbook = new exceljs.Workbook();
            let sheet = workbook.addWorksheet("post");

            sheet.columns = [
                { header: "S.No", key: "sno", width: 10 },
                { header: "Title", key: "title", width: 25 },
                { header: "Description", key: "description", width: 35 },
                { header: "Created At", key: "createdAt", width: 35 }
            ];

            posts.forEach((post, index) => {
                sheet.addRow({
                    sno: index + 1,
                    title: post.title,
                    description: post.description,
                    createdAt: post.createdAt ? new Date(post.createdAt).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata"
                    })
                        : ""
                });
            });
            res.setHeader(
                "Content-Type",
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            );

            res.setHeader(
                "Content-Disposition",
                `attachment; filename=Post_${Date.now()}.xlsx`
            );

            await workbook.xlsx.write(res);

            return res.end();
        } catch (error) {
            return res.status(500).json({ success: false, message: error.message })
        }
    },

    async likeExcelDocument(req, res) {
        try {
            let likes = await LikesAggeregation();
            let workbook = new exceljs.Workbook();
            let sheet = workbook.addWorksheet("likes");


            sheet.columns = [
                { header: "S.No", key: "sno", width: 10 },
                { header: "ID", key: "_id", width: 35 },
                { header: "Post Id", key: "post_id", width: 45 },
                { header: "Title", key: "title", width: 45 },
                { header: "User Name", key: "username", width: 35 },
                { header: "CreatedAt", key: "createdAt", width: 35 }
            ];

            let headerrow = sheet.getRow(1);
            headerrow.eachCell((cell) => {
                cell.font = {
                    name: "Calibri",
                    bold: true,
                    size: 12,
                    color: { argb: "FFFFFFFF" }
                };

                cell.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: "FF0070C0" }
                };

                cell.alignment = {
                    vertical: "middle",
                    horizontal: "center"
                };
                cell.border = {
                    top: { style: "thin" },
                    left: { style: "thin" },
                    bottom: { style: "thin" },
                    right: { style: "thin" }
                }
            });
            likes.forEach((like, index) => {
                sheet.addRow({
                    sno: index + 1,
                    _id: like._id.toString(),
                    post_id: like.post_id.toString(),
                    title: like.title,
                    username: like.username,
                    createdAt: like.createdAt ? new Date(like.createdAt).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata"
                    })
                        : ""
                })
            });
            res.setHeader(
                "Content-Type",
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            );
            res.setHeader(
                "Content-Disposition",
                `attachment; filename=Likes_${Date.now()}.xlsx`
            );

            await workbook.xlsx.write(res);
            return res.end();
        } catch (error) {
            console.log(error)
            return res.status(500).json({ success: false, message: error.message });
        }
    },




}
async function LikesAggeregation() {
    return await Likes.aggregate([
        {
            $match: {
                $or: [
                    { deleted_at: null },
                    { deleted_at: { $exists: false } }
                ]
            }
        }, {
            $lookup: {
                from: 'users',
                localField: 'user_id',
                foreignField: '_id',
                as: 'user_details'
            }
        },
        { $unwind: "$user_details" },
        {
            $lookup: {
                from: 'posts',
                localField: 'post_id',
                foreignField: '_id',
                as: 'post_details'
            }
        }, { $unwind: "$post_details" },
        {
            $project: {
                _id: 1,
                post_id: 1,
                title: "$post_details.title",
                createdAt: 1,
                username: "$user_details.name"
            }
        }
    ]);
}   