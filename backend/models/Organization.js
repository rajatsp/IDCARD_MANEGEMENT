// backend/models/Organization.js
import mongoose from "mongoose";

const organizationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    address: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    logo: { type: String, default: null },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

organizationSchema.index({ name: 1, email: 1 });

const Organization = mongoose.model("Organization", organizationSchema);
export default Organization;
