const express =require("express");
const app=express();
const port= process.env.PORT||3000;

app.use(express.static("frontend"));

console.log("Iam in server.js");
console.log("Iam from earth");

app.listen(port,function(){
    console.log("Server is running on port: http://localhost:"+port);
});