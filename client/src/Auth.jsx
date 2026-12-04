
import { useState } from "react";
import { saveToken } from "./services/taskService";
import {
  ClipboardList,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import "./Auth.css";

const API_URL = "http://localhost:5000/api/auth";

export default function Auth({ onAuthenticated }) {
  const [mode, setMode] = useState("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isRegister = mode === "register";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (isRegister && name.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const endpoint = isRegister ? "register" : "login";

      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...(isRegister ? { name: name.trim() } : {}),
          email: email.trim(),
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Authentication failed.");
      }

      const token = result.data?.token;

      if (!token) {
        throw new Error("Server did not return an authentication token.");
      }

      saveToken(token);

      setSuccess(
        isRegister
          ? "Account created successfully!"
          : "Login successful!"
      );

      onAuthenticated();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(isRegister ? "login" : "register");
    setError("");
    setSuccess("");
    setPassword("");
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <ClipboardList size={25} />
          </div>
          <span>TaskFlow</span>
        </div>

        <div className="auth-visual-content">
          <span className="auth-eyebrow">
            YOUR PRODUCTIVITY SPACE
          </span>

          <h1>
            Turn your
            <br />
            plans into
            <br />
            <span>progress.</span>
          </h1>

          <p>
            Organize your work, manage priorities, and keep
            everything moving forward in one place.
          </p>

          <div className="auth-feature">
            <CheckCircle2 size={19} />
            <span>Everything organized in one workspace</span>
          </div>

          <div className="auth-feature">
            <CheckCircle2 size={19} />
            <span>Track tasks and monitor your progress</span>
          </div>

          <div className="auth-feature">
            <CheckCircle2 size={19} />
            <span>Stay focused on what matters</span>
          </div>
        </div>

        <div className="auth-visual-footer">
          Make every day productive.
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            <div className="auth-brand-icon">
              <ClipboardList size={23} />
            </div>
            <span>TaskFlow</span>
          </div>

          <div className="auth-heading">
            <span className="auth-form-eyebrow">
              {isRegister ? "GET STARTED" : "WELCOME BACK"}
            </span>

            <h2>
              {isRegister ? "Create your account" : "Welcome back"}
            </h2>

            <p>
              {isRegister
                ? "Create your account to start managing your tasks."
                : "Sign in to continue to your workspace."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {isRegister && (
              <div className="auth-field">
                <label htmlFor="auth-name">Full name</label>

                <div className="auth-input-wrapper">
                  <User size={18} />
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={50}
                  />
                </div>
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="auth-email">Email address</label>

              <div className="auth-input-wrapper">
                <Mail size={18} />
                <input
                  id="auth-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="auth-password">Password</label>

              <div className="auth-input-wrapper">
                <Lock size={18} />
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="auth-message auth-error" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="auth-message auth-success">
                {success}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create account"
                  : "Sign in"}

              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="auth-switch">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <button type="button" onClick={switchMode}>
              {isRegister ? "Sign in" : "Create account"}
            </button>
          </div>

          <p className="auth-security-note">
            Your workspace is protected with secure authentication.
          </p>
        </div>
      </section>
    </main>
  );
}
