import "./App.css";
import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import { authClient } from "./lib/auth";
import LoginPage from "./pages/LoginPage";
import PageLoader from "./components/PageLoader";
import { Navigate } from "react-router";
function App() {
  const { data: session, isPending } = authClient.useSession();
  if (isPending) return <PageLoader />;

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/men" element={<HomePage />} />
        <Route path="/women" element={<HomePage />} />
        <Route path="/browse" element={<HomePage />} />
        <Route path="/about" element={<HomePage />} />

        <Route
          path="/login"
          element={!session ? <LoginPage /> : <Navigate to="/home" />}
        />
      </Routes>
    </>
  );
}

export default App;
