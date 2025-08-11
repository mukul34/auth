import Notification from "../models/Notification.js";
import { devLogger, errorLogger, infoLogger } from "../utils/logger/index.js";
import { internalServer, successResponse } from "../utils/response/index.js";

export const sendNotification = async (req, res) => {
  try {
    infoLogger(
      "NotificationController",
      "sendNotification",
      req.body,
      "Sending notification"
    );
    const notification = await Notification.create(req.body);
    devLogger(
      "NotificationController",
      "sendNotification",
      notification,
      "Notification sent successfully"
    );

    // dummy connection
    let ws = new WebSocket("ws://localhost:8080");
    ws.onopen = () => {
      ws.send(JSON.stringify({ type: "notification", data: notification }));
    };
    return successResponse(res, "Notification sent");
  } catch (error) {
    errorLogger(
      "NotificationController",
      "sendNotification",
      error,
      "Error sending notification"
    );
    return internalServer(res, "Error in sending notification", {
      error: error.message,
    });
  }
};
