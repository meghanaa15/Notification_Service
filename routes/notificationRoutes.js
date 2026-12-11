const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");

router.get("/",(req,res)=>{
    res.send("Welcome to Notification Service API");
});

router.post("/notifications",notificationController.createNotification);

router.put("/notifications/:id",notificationController.updateNotification);

router.get("/notifications",notificationController.getAllNotifications);

router.get("/notifications/paginated",notificationController.getPaginateNotifications);

router.get("/notifications/unread",notificationController.getUnreadNotifications);

router.get("/notifications/read",notificationController.getReadNotifications);

router.get("/notifications/type/",(req,res)=>{
    return res.status(400).json({
        message:"Notification type is required"
    });
});

router.get("/notifications/:id",notificationController.getNotificationById);

router.delete("/notifications/:id",notificationController.deleteNotificationById);

router.patch("/notifications/:id/read", notificationController.markNotificationAsRead);


module.exports = router;