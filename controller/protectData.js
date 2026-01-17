import { UserModel } from "../model/user.model.js";
import { responseHelper } from "../util/helper.js";
import STATUS_CODES from "../util/satusCode.js";
import mongoose from "mongoose";

export const SingleUserDetails = async (req, res) => {
  try {
    // const { userId } = req.body;
    const userId = req.user.id;
    // const second= req.user.userId;
    console.log(userId);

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

export const CheckingProtectedRoute = (req, res) => {
  try {
    responseHelper(
      res,
      STATUS_CODES.OK,
      true,
      "Api is working of proteced routes",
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

export const UserLogout = (req, res) => {
  try {
    // 🔹 Clear the JWT cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: false, // true in production (HTTPS)
      sameSite: "strict",
    });

    return responseHelper(
      res,
      STATUS_CODES.OK,
      true,
      "Logged out successfully",
    );
  } catch (error) {
    console.error("Logout error:", error.message);
    return responseHelper(
      res,
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      false,
      "Internal server error",
    );
  }
};
