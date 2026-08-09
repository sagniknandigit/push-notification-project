import { Router } from "express";
import sendNotificationController from "../controllers/sendNotification.controller.js";
import notificationHistoryController from "../controllers/notificationHistory.controller.js";
import notificationStatusController from "../controllers/notificationStatus.controller.js";
import verify_jwt from "../components/verify_jwt.js";

const notificationRouter = Router();

notificationRouter.post('/send',verify_jwt,sendNotificationController);
notificationRouter.get('/history',verify_jwt, notificationHistoryController);
notificationRouter.get('/status/:notificationId',verify_jwt, notificationStatusController);

export default notificationRouter;