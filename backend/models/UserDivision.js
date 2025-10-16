// ✅ backend/models/UserDivision.js
import mongoose from "mongoose";

const userDivisionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    division: { type: String, required: true },
    password: { type: String, required: true },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const UserDivision = mongoose.model("UserDivision", userDivisionSchema);
export default UserDivision;
