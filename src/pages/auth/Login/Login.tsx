import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import axiosInstance from "../../../services/api/axiosInstance";
// import AuthField from "../shared/AuthField";
import AuthShell from "../shared/AuthShell";
import { TextField } from "../../../components/ui/TextField/TextField";

interface LoginResponse {
  status: string;
  message: string;
  token: string;
  user_details: {
    user_mem_id: number;
    user_name: string;
    user_mobile_no: string;
    user_email: string;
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
        localStorage.setItem("accessToken", result.token);
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("user_mem_id", String(user.user_mem_id));
        localStorage.setItem("user_name", user.user_name);
        localStorage.setItem("user_email", user.user_email);
        localStorage.setItem("user_mobile_no", user.user_mobile_no);
        navigate(location.state?.from?.pathname || "/menupage", {
          replace: true,
        });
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
        {error && (
          <p role="alert" className="auth__message is-error">
            {error}
          </p>
        )}
        <button className="auth__submit" type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </AuthShell>
  );
};

export default Login;
