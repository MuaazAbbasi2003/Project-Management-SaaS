import User from "../models/user-model.js";
import ApiError from "../utils/api-error.js";
import {
  generateVerificationToken,
  hashVerificationToken,
} from "../utils/token.js";
import sendVerificationEmail from "./verification-email.service.js";

const registerUser = async (data) => {
  const { unhashedToken } = generateVerificationToken();
  const { hashedToken } = hashVerificationToken(unhashedToken);

  const expiry = new Date(Date.now() + 20 * 60 * 1000);

  let user;
  try {
    user = await User.create({
      email: data.email,
      password: data.password,
      username: data.username,
      isEmailVerified: false,
      fullName: data.fullName,
      emailVerificationToken: hashedToken,
      emailVerificationExpiry: expiry,
    });
  } catch (error) {
    if (error.code === 11000) {
      const e = error.keyValue ?? error;

      if (e.email) {
        throw new ApiError(409, "Email already registered");
      }

      if (e.username) {
        throw new ApiError(409, "Username already taken");
      }
    }

    throw error;
  }
  await sendVerificationEmail({
    email: user.email,
    fullName: user.fullName,
    token: unhashedToken,
  });
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
  };
};

export default registerUser;
