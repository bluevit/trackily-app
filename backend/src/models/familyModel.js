import mongoose from "mongoose";

const familySchema = new mongoose.Schema(
  {
    familyName: { type: String },
    familyCode: { type: String, required: true, unique: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

export default mongoose.model("Family", familySchema);
