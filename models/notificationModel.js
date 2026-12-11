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

function getPaginateNotifications(limit,offset,callback){
    const query =`SELECT * FROM notifications
    ORDER BY created_at DESC,id DESC
    LIMIT ? offset ?`;

    db.query(query,[limit,offset],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result)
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

function getUnreadNotifications(callback){
    const query = `SELECT * FROM notifications WHERE is_read = 0`;
    db.query(query,(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);

    });

}

function getReadNotifications(callback){
    const query = `SELECT * FROM notifications WHERE is_read = 1`;
    db.query(query,(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}

function updateNotification(id,title,message,type,callback){
    const query=`UPDATE notifications SET title = ?,message = ?,type = ? WHERE id = ?`;
    db.query(query,[title,message,type,id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}

function getNotificationsByType(type,callback){
    const query = `SELECT * FROM notifications WHERE type = ?`;
    db.query(query,[type],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });

}
module.exports={
    createNotification,
    getAllNotifications,
    getPaginateNotifications,
    getNotificationById,
    deleteNotificationById,
    markNotificationAsRead,
    getUnreadNotifications,
    getReadNotifications,
    updateNotification,
    getNotificationsByType
};