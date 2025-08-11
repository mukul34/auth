import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  userId: String,
  message: { type: String },
});

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
