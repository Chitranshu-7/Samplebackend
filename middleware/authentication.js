import jwt from "jsonwebtoken";
import { responseHelper } from "../util/helper.js";
import STATUS_CODES from "../util/satusCode.js";

export const Authentication = (req, res, next) => {
  try {
    // 🔹 Get token from cookies
    const token = req.cookies?.token;

    if (!token) {
      return responseHelper(
        res,
        STATUS_CODES.UNAUTHORIZED,
        false,
        "Authentication required. Please login.",
      );
    }

    // 🔹 Verify token
    const decoded = jwt.verify(token, "Chitranshu@10");

    // 🔹 Attach user data to request
    req.user = decoded; // { userId, role, iat, exp }

    next(); // allow access
  } catch (error) {
    console.error("Authentication error:", error.message);

    return responseHelper(
      res,
      STATUS_CODES.UNAUTHORIZED,
      false,
      "Invalid or expired token",
    );
  }
};
