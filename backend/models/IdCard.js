// backend/models/IDCard.js
import mongoose from "mongoose";

const idCardSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    memberName: {
      type: String,
      required: true,
      trim: true,
    },
    memberId: { type: String, trim: true, required: true },
    status: { type: String, enum: ["Generated", "Pending"], default: "Pending" },
    issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    issuedDate: { type: Date, default: null },
  },
  { timestamps: true }
);

const IdCard = mongoose.model("IdCard", idCardSchema);
export default IdCard;
