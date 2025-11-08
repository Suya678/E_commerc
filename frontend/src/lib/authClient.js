import { createAuthClient } from "better-auth/react";
export const authClient = createAuthClient({
  // This should be base url of the server
  baseURL: "http://localhost:3000/api/auth",
});
