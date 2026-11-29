import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

const AuthPage = ({ mode, onLogin }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = mode === "signup";

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const userData = isSignup
      ? { username, email, password }
      : { email, password };

    try {
      const response = await api.post(`/user/${mode}`, userData);
      onLogin(response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to log in or create an account.",
      );
    } finally {
      setLoading(false);
    }
  };

  const switchPage = () => {
    navigate(isSignup ? "/login" : "/signup", {
      state: location.state,
    });
  };

  return (
    <section className="auth-panel">
      <p className="eyebrow">Welcome to the Marvel universe</p>
      <h1>{isSignup ? "Create an account" : "Log in"}</h1>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isSignup && (
          <label>
            Username
            <input
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
        )}

        <label>
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label>
          Password
          <input
            required
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        {error && <p className="error-message">{error}</p>}

        <button className="button button-red" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Sign up" : "Log in"}
        </button>
      </form>

      <p className="auth-switch">
        {isSignup ? "Already registered?" : "New here?"}{" "}
        <button type="button" className="text-button" onClick={switchPage}>
          {isSignup ? "Log in" : "Create an account"}
        </button>
      </p>
    </section>
  );
};

export default AuthPage;
