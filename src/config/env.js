import dotenv from "dotenv";

dotenv.config();

export const {
  PORT,
  MAIL_HOST,
  MAIL_PORT,
  MAIL_USER,
  MAIL_PASS,
  MAIL_TO
} = process.env;
