import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [page, setPage] = useState<"login" | "register" | "dashboard">("login");

  if (page === "login") {
    return (
      <Login
        goRegister={() => setPage("register")}
        goDash={() => setPage("dashboard")}
      />
    );
  }

  if (page === "register") {
    return <Register goLogin={() => setPage("login")} />;
  }

  return <Dashboard />;
}
