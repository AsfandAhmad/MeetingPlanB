import { User } from "../models/User.js";

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch profile", error: error.message });
  }
};

export const updateStudentConfig = async (req, res) => {
  try {
    const { studentName, rollNumber, responseMessage } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { studentName, rollNumber, responseMessage },
      { new: true, runValidators: true }
    ).select("-password");

    return res.json(updatedUser);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update student config", error: error.message });
  }
};

export const updateGoogleAppPassword = async (req, res) => {
  try {
    const { googlePassword } = req.body;

    if (!googlePassword) {
      return res.status(400).json({ message: "Google app password is required" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { googlePassword },
      { new: true, runValidators: true }
    ).select("-password -googlePassword");

    return res.json({
      message: "Google app password updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update app password", error: error.message });
  }
};
