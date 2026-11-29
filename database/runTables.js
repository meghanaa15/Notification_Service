const fs = require("fs");
const path = require("path");
const db = require("../config/db");

const sql = fs.readFileSync(path.join(__dirname,"createtables.sql"),"utf-8");

db.query(sql,(err,result)=>{
    if(err){
        console.log("Table Creation Failed:",err.message);
        db.end();
        return;
        
    }
    console.log("Notification Table Created Successfully!");



db.query("DESCRIBE notifications",(err,results)=>{
    if(err){
        console.log("Verification Failed:",err.message);
        db.end();
        return;
    }
    console.table(results);
    db.end();
   
});
});