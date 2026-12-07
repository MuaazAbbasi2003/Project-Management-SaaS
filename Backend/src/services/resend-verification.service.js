import User from "../models/user-model.js";
const resendEmail = async (email) => {
  try {
    const user = await User.findOne({ email: email });
  } catch (error) {}
};
