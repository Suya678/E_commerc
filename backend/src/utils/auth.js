import { betterAuth } from "better-auth";
import { dbConnection } from "../db/db_client.js";
import { openAPI } from "better-auth/plugins";
import "dotenv/config";

/**
 * Setting up a better auth instance to use fort authentication
 */
const auth = betterAuth({
  database: dbConnection,
  plugins: [openAPI()],
  emailAndPassword: {
    enabled: false,
  },
  trustedOrigins: [process.env.CLIENT_URL],
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    },
  },
});
export default auth;
