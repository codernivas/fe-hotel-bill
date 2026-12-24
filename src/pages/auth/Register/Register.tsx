import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import axiosInstance from "../../../services/api/axiosInstance";
import AuthShell from "../shared/AuthShell";
import { TextField } from "../../../components/ui/TextField/TextField";

interface RegisterResponse {
  status: string;
  message: string;
  user_mem_id?: number;
}

const Register = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      const { data: result } = await axiosInstance.post<RegisterResponse>(
        "/auth/signup",
        {
          user_email: email.trim(),
          user_password: password,
          user_name: name.trim(),
          user_mobile_no: mobileNo.trim(),
        },
      );

      if (result.status === "success") {
        setSuccess(result.message || "Registration successful!");
        setTimeout(() => navigate("/login", { replace: true }), 1500);
      } else {
        setError(result.message || "Registration failed.");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "Registration failed. Please try again.",
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Sign up to start managing your projects."
      footer={
        <>
          Already have an account? <Link to="/login">Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleRegister}>
        <TextField
          label="Name"
          autoComplete="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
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
          label="Mobile number"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="Enter your mobile number"
          pattern="[0-9]{10}"
          maxLength={10}
          helper="10 digits"
          value={mobileNo}
          onChange={(e) => setMobileNo(e.target.value)}
          required
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Create your password"
          minLength={8}
          helper="At least 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && (
          <p role="alert" className="auth__message is-error">
            {error}
          </p>
        )}
        {success && (
          <p role="status" className="auth__message is-success">
            {success}
          </p>
        )}
        <button
          className="auth__submit"
          type="submit"
          disabled={loading || !!success}
        >
          {loading ? "Creating account..." : "Sign up"}
        </button>
      </form>
    </AuthShell>
  );
};

export default Register;
