import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { postJSON, errorText } from "../api";
import { useAuth } from "../AuthContext";
import "./Auth.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const goTo = location.state?.from || "/";

  const [mode, setMode] = useState("login"); // "login" or "register"
  const [form, setForm] = useState({ name: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const data = await postJSON(
        mode === "login" ? "/login/" : "/register/",
        form
      );
      login(data);
      navigate(goTo, { replace: true });
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-box">
      <h1>{mode === "login" ? "Log in" : "Create an account"}</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        {mode === "register" && (
          <label>
            Full name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
        )}
        <label>
          Phone number
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="07XX XXX XXX" required />
        </label>
        <label>
          Password {mode === "register" && "(at least 6 characters)"}
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Please wait..." : mode === "login" ? "Log in" : "Register"}
        </button>
      </form>

      <p className="switch">
        {mode === "login" ? "New customer? " : "Already registered? "}
        <button
          type="button"
          onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
        >
          {mode === "login" ? "Create an account" : "Log in"}
        </button>
      </p>
    </div>
  );
}