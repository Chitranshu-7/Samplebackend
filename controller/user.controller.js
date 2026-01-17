import { UserModel } from "../model/user.model.js";
import { responseHelper } from "../util/helper.js";
import STATUS_CODES from "../util/satusCode.js";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

export const UserRegistration = async (req, res) => {
  try {
    const { fullName, email, mobileNumber, password, address, role } = req.body;

    // 🔹 Basic Validation
    if (!fullName || !email || !mobileNumber || !password || !address) {
      return responseHelper(
        res,
        STATUS_CODES.BAD_REQUEST,
        false,
        "All required fields must be provided",
      );
    }

    // 🔹 Check existing user
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return responseHelper(
        res,
        STATUS_CODES.CONFLICT,
        false,
        "User already exists",
      );
    }

    // 🔹 Hash password
    // const hashedPassword = await bcrypt.hash(password, 10);

    // 🔹 Save user
    const newUser = await UserModel.create({
      fullName,
      email,
      mobileNumber,
      password,
      address,
      role,
    });

    return responseHelper(
      res,
      STATUS_CODES.CREATED,
      true,
      "User registered successfully",
      {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role,
      },
    );
  } catch (error) {
    console.error("Registration Error:", error.message);

    return responseHelper(
      res,
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      false,
      "Internal server error",
    );
  }
};

export const GetSingleUserDetails = async (req, res) => {
  try {
    const { userId } = req.body;

    // 🔹 Validate userId
    if (!userId) {
      return responseHelper(
        res,
        STATUS_CODES.BAD_REQUEST,
        false,
        "User ID is required",
      );
    }

    // 🔹 Validate Mongo ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return responseHelper(
        res,
        STATUS_CODES.BAD_REQUEST,
        false,
        "Invalid User ID",
      );
    }

    // 🔹 Fetch user (exclude password)
    const user = await UserModel.findById(userId).select("-password");

    if (!user) {
      return responseHelper(
        res,
        STATUS_CODES.NOT_FOUND,
        false,
        "User not found",
      );
    }

    return responseHelper(
      res,
      STATUS_CODES.OK,
      true,
      "User details fetched successfully",
      user,
    );
  } catch (error) {
    console.error("GetSingleUserDetails error:", error.message);

    return responseHelper(
      res,
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      false,
      "Internal server error",
    );
  }
};

// User login
export const UserLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Email checking
    if (!email) {
      return responseHelper(
        res,
        STATUS_CODES.BAD_REQUEST,
        false,
        "Email is required",
      );
    }

    // 2️⃣ Password validation
    if (!password) {
      return responseHelper(
        res,
        STATUS_CODES.BAD_REQUEST,
        false,
        "Password is required",
      );
    }

    // 3️⃣ Check user exists
    const user = await UserModel.findOne({ email });
    if (!user) {
      return responseHelper(
        res,
        STATUS_CODES.UNAUTHORIZED,
        false,
        "Invalid email or password",
      );
    }

    // 4️⃣ Plain password comparison (NO bcrypt)
    if (user.password !== password) {
      return responseHelper(
        res,
        STATUS_CODES.UNAUTHORIZED,
        false,
        "Invalid email or password",
      );
    }

    // 5️⃣ Create JWT token
    const token = jwt.sign({ id: user._id }, "Chitranshu@10", {
      expiresIn: "1h",
    });

    // 6️⃣ Store token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "strict",
      maxAge: 20 * 60 * 1000, // 2 minutes
    });

    // 7️⃣ Success response
    return responseHelper(res, STATUS_CODES.OK, true, "Login successful", {
      id: user._id,
      email: user.email,
    });
  } catch (error) {
    console.error("UserLogin error:", error);
    return responseHelper(
      res,
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      false,
      "Internal server error",
    );
  }
};


