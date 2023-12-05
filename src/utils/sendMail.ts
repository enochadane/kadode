import formData from "form-data";
import Mailgun from "mailgun.js";
import { generateEmailTemplate } from "./emailTemplate";

interface MailInputs {
  senderName: string;
  message: string;
  giftCardLink: string;
  receiverEmail: string;
}

const API_KEY = process.env.MAILGUN_API_KEY || "";
const DOMAIN = process.env.MAILGUN_DOMAIN || "";

const mailgun = new Mailgun(formData);
const client = mailgun.client({
  username: "api",
  key: API_KEY,
  //   url: "https://api.us.mailgun.net",
  //   public_key: process.env.MAILGUN_PUBLIC_KEY,
});

export const sendKadodeMail = async ({
  senderName,
  message,
  giftCardLink,
  receiverEmail,
}: MailInputs) => {
  const messageData = {
    from: "Kadode <admin@kadode.app>",
    to: receiverEmail,
    subject: "You got a Gift Card!",
    html: generateEmailTemplate({ name: senderName, message, giftCardLink }),
  };

  try {
    const emailRes = await client.messages.create(DOMAIN, messageData);
    console.log(emailRes, "email response");
  } catch (error) {
    console.log("Error sending email:", error);
  }
};
