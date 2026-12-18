const notificationModel = require("../models/notificationModel");
function createNotification(req,res){
    const recipient_id = req.user.id;
    const {title,message,type} = req.body;

    if(!recipient_id || !title || !message || !type){
        return res.status(400).json({
            message:"All fields are required"
        });
    }
    if(
        String(recipient_id).trim()===""||
        title.trim()===""||
        message.trim()===""||
        type.trim()===""
    ){
        return res.status(400).json({
            message:"Fields cannot contain only spaces"
        });
    }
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
    notificationModel.getAllNotifications(req.user.id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message: "Failed to get notifications"
            });
        }
        res.status(200).json(result);
    });
}

function getPaginateNotifications(req,res){
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if(
        !Number.isSafeInteger(page)||
        !Number.isSafeInteger(limit)||
        page<1||
        limit<1||
        limit>100
    ){
        return res.status(400).json({
            message:"Page must be a positive integer and limit must be between 1 and 100"
        });
    }
    const offset = (page-1)*limit;

    if(!Number.isSafeInteger(offset)){
        return res.status(400).json({
            message:"Requested page is too large"
        });
    }

    notificationModel.getPaginateNotifications(req.user.id,limit,offset,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to fetch paginated notifications",
                error: err.message
            });
        }
        res.status(200).json({
            currentPage: page,
            limit: limit,
            data: result
        });
    
    });
}

function getNotificationById(req,res){
    const id = req.params.id;

    if(!/^[1-9]\d*$/.test(id)){
        return res.status(400).json({
            message:"Invalid notification ID"
        });

    }
    notificationModel.getNotificationById(id,req.user.id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to fetch notification",
                error:err.message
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
    const recipient_id=req.user.id;

    if(!/^[1-9]\d*$/.test(id)){
        return res.status(400).json({
            message:"Invalid notification ID"
        });
    }

    notificationModel.deleteNotificationById(id,recipient_id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to delete notification",
                error:err.message
        });
    }

    if(result.affectedRows===0){
        return res.status(404).json({
            message:"Notification not found"
        });
    }

    return res.status(200).json({
        message:"Notification deleted successfully"
    });
});

}
    
function markNotificationAsRead(req,res){
    const recipient_id = req.user.id;
    const id = req.params.id;

    if(!/^[1-9]\d*$/.test(id)){
        return res.status(400).json({
            message:"Invalid notification ID"
        });
    }

    notificationModel.markNotificationAsRead(id,recipient_id,(err,result)=>{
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
    notificationModel.getUnreadNotifications(req.user.id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to fetch unread notifications"
            });
        }
        res.status(200).json(result);
    });
}

function getReadNotifications(req,res){
    notificationModel.getReadNotifications(req.user.id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to fetch read notifications"
            });
        }
        res.status(200).json(result);
    });
}

function updateNotification(req,res){
    const id = req.params.id;
    const{title,message,type}=req.body;

    if(!/^[1-9]\d*$/.test(id)){
        return res.status(400).json({
            message:"Invalid notification ID"
        });
    }

    if(!title || !message || !type){
        return res.status(400).json({
            message:"All fields are required"
        });
    }

    if(
        typeof title !== "string" ||
        typeof message !== "string" ||
        typeof type !== "string" ||
        title.trim() === "" ||
        message.trim() === "" ||
        type.trim() === ""
    ){
        return res.status(400).json({
            message:"Fields must be valid non-empty strings"
        });
    }

    notificationModel.updateNotification(id,req.user.id,title,message,type,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to  update notification"
            });

        }
        if(result.affectedRows===0){
            return res.status(404).json({
                message:"Notification not found"
            });

        }
        res.status(200).json({
            message:"Notification updated successfully"
        });
    }
);
}

function getNotificationsByType(req,res){
    const type = req.params.type;

    if(!type || type.trim() === ""){
        return res.status(400).json({
            message:"Notification type is required"
        });
    }

    notificationModel.getNotificationsByType(type,req.user.id,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Failed to fetch notifications"
            });
        }
        if(result.length===0){
            return res.status(404).json({
                message:"No notifications found for this type"
            });
        }
        res.status(200).json(result);
    });
}
module.exports = {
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