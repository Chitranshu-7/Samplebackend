import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // 🔹 Basic Identity
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    // 🔹 Contact Info (Login)
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    mobileNumber: {
      type: String,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },
    
    email:{
    type:String,
    unique:true,
    lowercase:true,
    },

    // 🔹 Address (Minimal)
    address: {
      city: {
        type: String,
        required: true,
      },
      district: {
        type: String,
        required: true,
      },
      state: {
        type: String,
        required: true,
      },
      pincode: {
        type: String,
        required: true,
      },
    },

    // 🔹 User Role
    role: {
      type: String,
      enum: ["Citizen", "Police"],
      default: "Citizen",
    },

    // 🔹 Account Status
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

export const UserModel = mongoose.model("User", userSchema);
