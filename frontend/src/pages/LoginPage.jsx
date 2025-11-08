import { authClient } from "../lib/authClient.js";
import NavBar from "../components/NavBar.jsx";

function LoginPage() {
  const handleLogin = async (provider) => {
    console.log(provider);
    console.log(import.meta.env.VITE_SERVER_BASE_URL);
    await authClient.signIn.social({
      provider: provider,
      callbackURL: "http://localhost:5173/home",
      /* TODO, optional
      errorCallbackURL: "/error",
      newUserCallbackURL: "/welcome",
      disableRedirect: true,
      */
    });
  };

  // Reference:https://www.youtube.com/watch?v=ZuwigEmwsTM&t=8209s
  return (
    <div className="h-screen flex flex-col space-y-2" data-theme="lemonade">
      <NavBar />
      <div className="flex grow justify-center items-center">
        <div className="flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-secondary/10 rounded-xl shadow-lg overflow-hidden">
          {/* Sign up/ Sign in form*/}
          <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col gap-9">
            <div className="font-bold mb-4 flex items-center justify-start gap-2 flex-col text-base-content tracking-wider ">
              <h1 className="text-3xl ">Welcome Back</h1>
              <p className=" text-lg">Sign in with your preferred account</p>
            </div>
            <div className="space-y-4">
              <button
                onClick={() => handleLogin("github")}
                className="btn btn-outline btn-lg w-full gap-3 hover:bg-primary/30 "
              >
                <img
                  src="/github-svgrepo-com.svg"
                  className="w-8 h-8 "
                  alt="github logo"
                />
                Continue with GitHub
              </button>
              <button
                className="btn btn-outline btn-lg w-full gap-3 hover:bg-primary/30 "
                onClick={() => handleLogin("google")}
              >
                <img
                  src="/google-svgrepo-com.svg"
                  className="w-8 h-8 "
                  alt="google logo"
                />
                Continue with Google
              </button>
              <button
                onClick={() => handleLogin("microsoft")}
                className="btn btn-outline btn-lg w-full gap-3 hover:bg-primary/30  "
              >
                <img
                  src="/microsoft-svgrepo-com.svg"
                  className="w-8 h-8 "
                  alt="Microsoft logo"
                />
                Continue with Microsoft
              </button>
            </div>
          </div>

          {/* Illustration */}
          <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
            <div className="max-w-md p-8">
              <div className="relative aspect-square max-w-sm mx-auto">
                <a href="https://storyset.com/business">
                  <img
                    src="/fashion_shop.svg"
                    alt="Fashion shop illustration"
                    className="w-full h-full"
                  />
                </a>
              </div>

              <div className="text-center space-y-3 mt-6">
                <h2 className="text-xl font-semibold">
                  Join Millions of Happy Customers
                </h2>
                <p className="opacity-70">
                  Sign in to add to your cart and get exclusive deals
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
