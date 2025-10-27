import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ["parent", "child"], required: true },
    familyId: { type: mongoose.Schema.Types.ObjectId, ref: "Family" },
    batteryLevel: { type: Number, default: null },
    online: { type: Boolean, default: false },
    location: {
      lat: { type: Number },
      lng: { type: Number },
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
