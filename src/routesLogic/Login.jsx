import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleLogin = (role) => {
    const user = {
      name: "Triveni",
      role: role,
      token: "dummy-token",
    };
    login(user);
    navigate("/dashboard");
  };
  return (
    <>
      <h2>Login</h2>
      <button onClick={() => handleLogin("Admin")}>Login as Admin</button>
      <br />
      <br />
      <button onClick={() => handleLogin("Editor")}>Login as Editor</button>
      <br />
      <br />
      <button onClick={() => handleLogin("Viewer")}>Login as Viewer</button>
    </>
  );
};

export default Login;
