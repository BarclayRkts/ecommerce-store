import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login } from "@/services/auth/authApi";
import { Link, useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const response = await login(username, password);
      if (response.ok) {
        localStorage.setItem("username", username);
        navigate("/shop");
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Login failed";
      setError(errorMessage);
    }
  };

  return (
    <form className="auth-login-form" onSubmit={handleSubmit}>
      <header className="auth-login-heading">
        <p>Welcome back</p>
        <h1>Sign in to Moss &amp; Oak</h1>
        <span>Enter your email and password to continue.</span>
      </header>

      <div className="auth-login-fields">
        <div className="auth-login-field">
          <label htmlFor="login-email">Username</label>
          <Input
            id="login-email"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="Enter your username"
            className="auth-login-input"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="auth-login-field">
          <label htmlFor="login-password">Password</label>
          <Input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            className="auth-login-input"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      <label className="auth-login-remember">
        <input type="checkbox" name="remember-me" />
        <span>Remember me</span>
      </label>

      <Button type="submit" className="auth-login-submit">Sign In</Button>
      {error && <p role="alert" className="auth-login-error">{error}</p>}
      <div className="auth-register-prompt">
        <p>New to Moss &amp; Oak?</p>
        <Link to="/register" className="auth-secondary-button">Create an account</Link>
      </div>
    </form>
  );
};

export default LoginForm;