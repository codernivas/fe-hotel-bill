import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

// import AuthShell from "../shared/AuthShell";
import { TextField } from "../../components/TextField/TextField";
import axiosInstance from "../../service/api/axiosInstance";
import AuthShell from "./shared/AuthShell";
import Alert from "../../components/Alert/Alert";

interface LoginResponse {
  status: string;
  message: string;
  token: string;
  user_details: {
    user_mem_id: number;
    user_name: string;
    user_mobile_no: string;
    user_email: string;
    admin: boolean;
  };
}

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const { data: result } = await axiosInstance.post<LoginResponse>(
        "/auth/login",
        {
          user_email: email,
          user_password: password,
        },
      );

      if (result.status === "success" && result.token) {
        const user = result.user_details;

        // Save complete authentication response
        localStorage.setItem("accessToken", result.token);

        // Save complete user details
        localStorage.setItem("user", JSON.stringify(user));

        // Save admin status
        localStorage.setItem("admin", String(user.admin));

        // Redirect based on role
        if (user.admin) {
          navigate("/dashboard", { replace: true });
        } else {
          navigate(location.state?.from?.pathname || "/menupage", {
            replace: true,
          });
        }
      } else {
        setError(result.message || "Login failed.");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Invalid email or password.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to start managing your projects."
      footer={
        <>
          New here? <Link to="/register">Create an account</Link>
        </>
      }
    >
      <form onSubmit={handleLogin}>
        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <Alert variant="error">{error}</Alert>}

        <Link to="/forgot-password" style={{ alignSelf: "flex-end" }}>
          Forgot password?
        </Link>

        <button
          className="ey-button ey-button--gradiant"
          type="submit"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </AuthShell>
  );
};

export default Login;
