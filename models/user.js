import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    phoneNumber: {
      type: String,
      trim: true
    },

    address: {
      type: String,
      trim: true
    },

    identity: {
      type: String,
      trim: true
    },

    dob: {
      type: Date
    },

    isDeleted: {
      type: Boolean,
      default: false
    },

    role: {
      type: String,
      enum: ["STUDENT", "TEACHER", "ADMIN"],
      default: "STUDENT"
    }
  },
  {
    timestamps: true
  }
);
    const UserModel = mongoose.model("User", userSchema);

    export default UserModel;