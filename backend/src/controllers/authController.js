import Family from "../models/familyModel.js";
import User from "../models/userModel.js";
import { generateFamilyCode } from "../utils/generateFamilyCode.js";

export const googleAuth = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      // Generate family code for parent
      const familyCode = generateFamilyCode();

      // Create family document
      const family = new Family({ familyCode });
      await family.save();

      // Create user
      user = new User({
        name,
        email,
        role,
        familyId: family._id,
      });
      await user.save();

      // Link user to family
      family.members.push(user._id);
      await family.save();
    }

    // 🔹 Fetch the related family to return the code
    const family = await Family.findById(user.familyId);

    res.status(200).json({
      success: true,
      user,
      familyCode: family?.familyCode || null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};



export const joinWithCode = async (req, res) => {
  try {
    const { name, email, familyCode } = req.body;

    if (!familyCode) {
      return res.status(400).json({ success: false, message: "Family code is required" });
    }

    // Find family by code (case-insensitive)
    const family = await Family.findOne({ familyCode: familyCode.toUpperCase() });

    if (!family) {
      return res.status(400).json({ success: false, message: "Invalid family code" });
    }

    // Check if user already exists
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        role: "child",
        familyId: family._id,
      });
    } else {
      user.familyId = family._id;
      user.role = "child";
      await user.save();
    }

    // ✅ Add user to family members array if not already added
    if (!family.members.includes(user._id)) {
      family.members.push(user._id);
      await family.save();
    }

    res.status(200).json({
      success: true,
      message: "Joined family successfully",
      user,
      familyId: family._id,
      familyCode: family.familyCode
    });
  } catch (error) {
    console.error("❌ joinWithCode error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
