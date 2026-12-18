const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");
const authenticateToken = require("../middleware/authMiddleware");


router.get("/",(req,res)=>{
    res.send("Welcome to Notification Service API");
});

router.post("/notifications",authenticateToken,notificationController.createNotification);

router.put("/notifications/:id",authenticateToken,notificationController.updateNotification);

router.get("/notifications",authenticateToken,notificationController.getAllNotifications);

router.get("/notifications/paginated",authenticateToken,notificationController.getPaginateNotifications);

router.get("/notifications/unread",authenticateToken,notificationController.getUnreadNotifications);

router.get("/notifications/read",authenticateToken,notificationController.getReadNotifications);

router.get("/notifications/type/",authenticateToken,(req,res)=>{
    return res.status(400).json({
        message:"Notification type is required"
    });
});

router.get("/notifications/type/:type",authenticateToken,notificationController.getNotificationsByType);

router.get("/notifications/:id",authenticateToken,notificationController.getNotificationById);

router.delete("/notifications/:id",authenticateToken,notificationController.deleteNotificationById);

router.patch("/notifications/:id/read",authenticateToken,notificationController.markNotificationAsRead);


module.exports = router;