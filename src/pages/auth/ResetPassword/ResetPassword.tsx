import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";

import axiosInstance from "../../../services/api/axiosInstance";
import AuthShell from "../shared/AuthShell";
import { TextField } from "../../../components/ui/TextField/TextField";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords don't match.");

    try {
      setLoading(true);
      setError("");

      await axiosInstance.post("/auth/reset-password", {
        token,
        new_password: password,
      });
      setDone(true);
    } catch (err: unknown) {
      setError(
        (axios.isAxiosError(err) && err.response?.data?.message) ||
          "Couldn't reset your password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Reset password"
      subtitle="Choose a new password for your account."
      footer={
        <>
          <Link to="/login">Back to sign in</Link>
          {" | "}
          <Link to="/forgot-password">Get a new link</Link>
        </>
      }
    >
      {done ? (
        <p role="status" className="auth__message is-success">
          Password reset. You can now sign in with your new password.
        </p>
      ) : !token ? (
        <p role="alert" className="auth__message is-error">
          This reset link is incomplete. Request a new one.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <TextField
            label="New password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <TextField
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />

          {error && (
            <p role="alert" className="auth__message is-error">
              {error}
            </p>
          )}

          <button className="auth__submit" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Reset password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
};

export default ResetPassword;