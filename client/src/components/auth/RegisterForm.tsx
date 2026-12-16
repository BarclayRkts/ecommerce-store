import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { register } from "../../services/auth/authApi";

const RegisterForm = () => {
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("confirmPassword")) {
      setMessage({ text: "Passwords do not match.", error: true });
      return;
    }

    const username = data.get("username");
    const email = data.get("email");
    const password = data.get("password");
    if (typeof username !== "string" || typeof email !== "string" || typeof password !== "string") {
      setMessage({ text: "Please complete all fields.", error: true });
      return;
    }
    setSubmitting(true);
    setMessage(null);
    try {
      await register(username, email, password);
      setMessage({ text: "Account created. You can now sign in.", error: false });
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : "Registration failed. Please try again.", error: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="auth-login-form" onSubmit={(event) => { void handleSubmit(event); }}>
      <header className="auth-login-heading">
        <p>Join us</p>
        <h1>Create an account</h1>
        <span>Make yourself at home with Moss &amp; Oak.</span>
      </header>
      <div className="auth-login-fields">
        <div className="auth-login-field">
          <label htmlFor="register-username">Username</label>
          <Input id="register-username" name="username" type="text" autoComplete="username" className="auth-login-input" required />
        </div>
        <div className="auth-login-field">
          <label htmlFor="register-email">Email address</label>
          <Input id="register-email" name="email" type="email" autoComplete="email" className="auth-login-input" required />
        </div>
        <div className="auth-login-field">
          <label htmlFor="register-password">Password</label>
          <Input id="register-password" name="password" type="password" autoComplete="new-password" className="auth-login-input" required />
        </div>
        <div className="auth-login-field">
          <label htmlFor="register-confirm-password">Confirm password</label>
          <Input id="register-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" className="auth-login-input" required />
        </div>
      </div>
      <Button type="submit" className="auth-login-submit" disabled={submitting}>
        {submitting ? "Registering..." : "Register"}
      </Button>
      {message && (
        <p role={message.error ? "alert" : "status"} className="auth-login-notice">{message.text}</p>
      )}
      <div className="auth-register-prompt">
        <p>Already have an account?</p>
        <Link to="/login" className="auth-secondary-button">Sign in</Link>
      </div>
    </form>
  );
};

export default RegisterForm;