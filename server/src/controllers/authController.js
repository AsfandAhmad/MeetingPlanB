import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import axios from "axios";
import { User } from "../models/User.js";

const signToken = (userId) => jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    return res.status(201).json({
      token: signToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        studentName: user.studentName,
        rollNumber: user.rollNumber,
        responseMessage: user.responseMessage,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Signup failed", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    return res.json({
      token: signToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        studentName: user.studentName,
        rollNumber: user.rollNumber,
        responseMessage: user.responseMessage,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Login failed", error: error.message });
  }
};

// Google OAuth Handlers
export const initiateGoogleAuth = (req, res) => {
  try {
    const scope = "openid profile email";
    const redirectUri = encodeURIComponent(process.env.GOOGLE_REDIRECT_URI);
    const clientId = process.env.GOOGLE_CLIENT_ID;

    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${clientId}&` +
      `redirect_uri=${redirectUri}&` +
      `response_type=code&` +
      `scope=${encodeURIComponent(scope)}&` +
      `access_type=offline`;

    return res.redirect(googleAuthUrl);
  } catch (error) {
    return res.status(500).json({ message: "Failed to initiate Google auth", error: error.message });
  }
};

export const handleGoogleCallback = async (req, res) => {
  try {
    const { code } = req.query;

    if (!code) {
      return res.status(400).json({ message: "Authorization code missing" });
    }

    // Exchange code for tokens
    const tokenResponse = await axios.post("https://oauth2.googleapis.com/token", {
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri: process.env.GOOGLE_REDIRECT_URI,
      grant_type: "authorization_code",
    });

    const { access_token, id_token } = tokenResponse.data;

    // Verify and decode ID token to get user info
    const userInfoResponse = await axios.get("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    const { id: googleId, email, name, picture } = userInfoResponse.data;

    // Find or create user
    let user = await User.findOne({ googleId });

    if (!user) {
      // Check if email already exists (for linking)
      const existingEmailUser = await User.findOne({ email });

      if (existingEmailUser) {
        // Link Google account to existing user
        existingEmailUser.googleId = googleId;
        existingEmailUser.authProvider = "google";
        existingEmailUser.profilePicture = picture;
        existingEmailUser.googleEmail = email;
        user = await existingEmailUser.save();
      } else {
        // Create new user
        user = await User.create({
          googleId,
          name,
          email,
          googleEmail: email,
          profilePicture: picture,
          authProvider: "google",
        });
      }
    }

    // Generate JWT token
    const token = signToken(user._id);

    // Redirect to frontend with token
    const frontendCallbackUrl = `http://localhost:5173/callback?token=${token}`;
    return res.redirect(frontendCallbackUrl);
  } catch (error) {
    console.error("Google callback error:", error);
    return res.status(500).json({ message: "Google authentication failed", error: error.message });
  }
};
