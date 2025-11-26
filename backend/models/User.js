import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      match: [/\S+@\S+\.\S+/, "Email format is invalid"],
    },
    fullName: {
      type: String,
      required: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
     role: {
    type: String,
    enum: ['User', 'Admin'],
    default: 'User',
  },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
