import NavBar from "../components/Nav/NavBar.jsx";
import { handleLogin } from "../lib/auth.js";
import LoginForm from "../components/LoginForm.jsx";
function LoginPage() {
  // Reference:https://www.youtube.com/watch?v=ZuwigEmwsTM&t=8209s
  return (
    <div className="h-screen flex flex-col space-y-2" data-theme="lemonade">
      <NavBar />
      <div className="flex grow justify-center items-center">
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
