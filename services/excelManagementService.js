import excelController from "../controller/excelController.js";

export default {
   async emptyExport() {
    try {
        let workbook = new exceljs.Workbook();
        let sheet = workbook.addWorksheet("Users");

        sheet.columns = [
            { header: "ID", key: "id", width: 10 },
            { header: "Name", key: "name", width: 20 },
            { header: "Email", key: "email", width: 30 }
        ];

        sheet.addRows([
            { id: "1", name: "Omesh", email: "omeshwar@gmail.com" },
            { id: "2", name: "eshwar", email: "eshwar@gmail.com" },
            { id: "3", name: "reddy", email: "reddy@gmail.com" },
        ]);

        return workbook;
    } catch (error) {
        return {code : 500, message:error.message}
    }
}
}