import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    systemName: { type: String, default: "ID Card Management System" },
    contactEmail: { type: String, default: "support@idcms.com" },
    maintenanceMode: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Settings", settingsSchema);
