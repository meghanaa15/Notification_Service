const notificationModel = require("../models/notificationModel");
function createNotification(req,res){
    const {recipient_id,title,message,type} = req.body;
    notificationModel.createNotification(
        recipient_id,
        title,
        message,
        type,
        (err,result)=>{
            if(err){
                return res.status(500).json({
                    error: err.message
                    
                });
            }
            res.status(201).json({
                message: "Notification created successfully",
                data: result
            });
        }
    )

}

function getAllNotifications(req,res){
    notificationModel.getAllNotifications((err,result)=>{
        if(err){
            return res.status(500).json({
                message: "Failed to get notifications"
            });
        }
        res.status(200).json(result);
    });
}

function getNotificationById(req,res){
    const id = req.params.id;
    notificationModel.getNotificationById(id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Error fetching notification"
            });
        }
        if(result.length===0){
            return res.status(404).json({
                message:"Notification not found"
            });
        }
        res.status(200).json(result[0]);

    });
}
function deleteNotificationById(req,res){
    const id = req.params.id;
    notificationModel.deleteNotificationById(id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to delete notification"
            });
        }
        if(result.affectedRows===0){
            return res.status(404).json({
                message:"Notification not found"
            });
        }
        res.status(200).json({
            message:"Notification deleted successfully"
        });
    });
}

function markNotificationAsRead(req,res){
    const id = req.params.id;

    notificationModel.markNotificationAsRead(id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to mark notification as read"
            });
        }

        if(result.affectedRows===0){
            return res.status(404).json({
                message:"Notification not found"
            });

        }
        res.status(200).json({
            message:"Notification marked as read successfully"
        });

    });

}

function getUnreadNotifications(req,res){
    notificationModel.getUnreadNotifications((err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to fetch unread notifications"
            });
        }
        res.status(200).json(result);
    });
}

function getReadNotifications(req,res){
    notificationModel.getReadNotifications((err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to fetch read notifications"
            });
        }
        res.status(200).json(result);
    });
}
module.exports = {
    createNotification,
    getAllNotifications,
    getNotificationById,
    deleteNotificationById,
    markNotificationAsRead,
    getUnreadNotifications,
    getReadNotifications
};