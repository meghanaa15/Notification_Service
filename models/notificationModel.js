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

function getAllNotifications(recipient_id,callback){
    const query = `SELECT * FROM notifications WHERE recipient_id = ?`;
    db.query(query,[recipient_id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });

}

function getPaginateNotifications(recipient_id,limit,offset,callback){
    const query =`SELECT * FROM notifications
    WHERE recipient_id = ?
    ORDER BY created_at DESC,id DESC
    LIMIT ? OFFSET ?`;

    db.query(query,[recipient_id,limit,offset],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result)
    });
}

function getNotificationById(id,recipient_id,callback){
    const query = `SELECT * FROM notifications 
    WHERE id = ? AND recipient_id = ?`;
    db.query(query,[id,recipient_id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}
function deleteNotificationById(id,recipient_id,callback){
    const query = `DELETE FROM notifications 
    WHERE id = ? AND recipient_id = ?`;
    db.query(query,[id,recipient_id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}

function markNotificationAsRead(id,recipient_id,callback){
    const query = `UPDATE notifications SET is_read = TRUE WHERE id = ? AND recipient_id=?`;
    db.query(query,[id,recipient_id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}

function getUnreadNotifications(recipient_id,callback){
    const query = `SELECT * FROM notifications WHERE is_read = 0 AND recipient_id=?`;
    db.query(query,[recipient_id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);

    });

}

function getReadNotifications(recipient_id,callback){
    const query = `SELECT * FROM notifications WHERE is_read = 1 AND recipient_id=?`;
    db.query(query,[recipient_id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}

function updateNotification(id,recipient_id,title,message,type,callback){
    const query=`UPDATE notifications SET title = ?,message = ?,type = ? WHERE id = ? AND recipient_id=?`;
    db.query(query,[title,message,type,id,recipient_id],(err,result)=>{
        if(err){
            return callback(err,null);
        }
        callback(null,result);
    });
}

function getNotificationsByType(type,recipient_id,callback){
    const query = `SELECT * FROM notifications WHERE type = ? AND recipient_id=?`;
    db.query(query,[type,recipient_id],(err,result)=>{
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