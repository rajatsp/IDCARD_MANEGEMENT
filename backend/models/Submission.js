import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  submittedBy: { type: String, required: true }, // Org admin email or org name
  divisions: [
    {
      id: Number,
      name: String,
      pending: Number,
      status: String,
    },
  ],
  submittedAt: { type: Date, default: Date.now },
});

const Submission = mongoose.model("Submission", submissionSchema);
export default Submission;
