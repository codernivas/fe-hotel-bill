import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import axiosInstance from "../../../services/api/axiosInstance";
import AuthShell from "../shared/AuthShell";
import { TextField } from "../../../components/ui/TextField/TextField";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const { data } = await axiosInstance.post<{ message: string }>(
        "/auth/forgot-password",
        { user_email: email.trim() }
      );
      setMessage(data.message);
    } catch (err: unknown) {
      setError(
        (axios.isAxiosError(err) && err.response?.data?.message) ||
          "Couldn't send the reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Forgot password"
      subtitle="Enter your email and we'll send you a reset link."
      footer={<Link to="/login">Back to sign in</Link>}
    >
      <form onSubmit={handleSubmit}>
        <TextField
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {error && (
          <p role="alert" className="auth__message is-error">
            {error}
          </p>
        )}
        {message && (
          <p role="status" className="auth__message is-success">
            {message}
          </p>
        )}

        <button className="auth__submit" type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send reset link"}
        </button>
      </form>
    </AuthShell>
  );
};

export default ForgotPassword;