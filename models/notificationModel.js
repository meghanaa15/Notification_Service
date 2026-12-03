const db =  require("../config/db");
function createNotification(recipient_id,title,message,type,callback){
    const query = `INSERT INTO notifications(recipient_id,title,message,type) 
    VALUES(?,?,?,?)
    `;
    db.query(query,[recipient_id,title,message,type],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}

function getAllNotifications(callback){
         const query = `SELECT * FROM notifications`;
         db.query(query,(err,result)=>{
            if(err){
                return callback(err,null);
            }
            callback(null,result);
         });

}

function getNotificationById(id,callback){
    const query =`SELECT * FROM notifications WHERE id = ?`;
    db.query(query,[id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}
function deleteNotificationById(id,callback){
    const query = `DELETE FROM notifications WHERE id = ?`;
    db.query(query,[id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}

function markNotificationAsRead(id,callback){
    const query = `UPDATE notifications SET is_read = TRUE WHERE id = ?`;
    db.query(query,[id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}
module.exports={
    createNotification,
    getAllNotifications,
    getNotificationById,
    deleteNotificationById,
    markNotificationAsRead
};