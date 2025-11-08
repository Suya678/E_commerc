import { authClient } from "../lib/authClient.js";

await authClient.signIn.social({
  provider: "google",
  callbackURL: "/dashboard",
  /* TO do , optional
    errorCallbackURL: "/error",
    newUserCallbackURL: "/welcome",
    disableRedirect: true,
    */
});
