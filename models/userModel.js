const db = require("../config/db");

function createUser(username,email,hashedpassword,callback){
    const query = `INSERT INTO users(username,email,passsword)
    VALUES(?,?,?)`;

    db.query(query,[username,email,hashedpassword],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);

    });

}

function getUserByEmail(email,callback){
    const query = "SELECT * FROM users WHERE email=?";

    db.query(query,[email],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });

}

module.exports = {
    createUser,
    getUserByEmail
};