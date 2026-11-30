import sendEmail from "./email.service.js";
import generateVerificationEmail from "../utils/emial-template.js";

const sendVerificationEmail = async ({ email, fullName, token }) => {
  const html = generateVerificationEmail({ fullName, token });

  return await sendEmail({
    to: email,
    subject: "Verify your ProjectFlow email address",
    html,
  });
};

export default sendVerificationEmail;
