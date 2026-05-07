import moment from "moment";


// task - 1

// console.log(moment().toString());

// console.log(moment().format("YYYY-MM-DD"));

// console.log(moment().format("DD-MM-YYYY"));

// console.log(moment().format("MMMM  Do YYYY,h:mm:ss a"))


// Task - 2: Add/Subtract


// const start = moment();
// const expiry = moment().add(7,"days");

// console.log(start.format("YYYY-MM-DD"));
// console.log(expiry.format("YYYY-MM-DD"))


// task -3 check the expiry date 

//  const expiryDate = moment().add(2,"days");

//  const currentDate = moment();

//  if(currentDate.isAfter(expiryDate)){
//     console.log("Expired")
//  }else{
//     console.log("not expired")
//  }

 // task -3  - time difference 

//  const loginTime = moment().subtract(2,"hours");

//  const currentTime = moment();

//  const diff = currentTime.diff(loginTime,"minutes");

//  console.log("user active since:",diff,"mintues");


// task -5 logging system 

// function logger(message){
//     console.log(`[${moment().format("MMMM Do YYYY, h:mm:ss a")}],$(message)`);
// }

// logger("users Logged:");
// logger("post Created");


// function logger(message) {
//     console.log(`[${moment().format("YYYY-MM-DD HH:mm:ss")}] ${message}`);
// }

// logger("User logged in");
// logger("Post created");
// logger("Database connected");

// const expiry = moment().add(5,"days");

// const now = moment().add(4,"days");

// if(now.isBefore(expiry)){
//     console.log("allow acccess")
// }else{
//     console.log("No access")
// // }


// let loginTime = moment().startOf("date").format("DD MM YYYY");

// console.log(loginTime);