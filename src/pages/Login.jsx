import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [touched, setTouched] = useState(false);

  const emailOk = useMemo(() => {
    // must end with @gmail.com and have something before it
    return /^[^@\s]+@gmail\.com$/i.test(email.trim());
  }, [email]);

  const passwordOk = password.trim().length >= 6; // simple rule (you can change)
  const canLogin = emailOk && passwordOk && accepted;

  const emailError =
    touched && !emailOk ? "Email must be a valid @gmail.com address." : "";

  const passwordError =
    touched && !passwordOk ? "Password must be at least 6 characters." : "";

  const handleLogin = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!canLogin) return;

    onLogin();
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "18px"
      }}
    >
      <div
        className="card"
        style={{
          width: "440px",
          padding: "34px"
        }}
      >
        <h1 style={{ fontSize: "26px" }}>Patient Portal Login</h1>
        <p style={{ marginTop: "10px", color: "#64748b" }}>
          Use your Gmail address to sign in.
        </p>

        <form onSubmit={handleLogin}>
          <label style={{ display: "block", marginTop: "18px" }}>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="example@gmail.com"
            type="email"
            autoComplete="username"
          />
          {emailError && (
            <div style={{ marginTop: "8px", color: "#b91c1c", fontSize: "13px" }}>
              {emailError}
            </div>
          )}

          <label style={{ display: "block", marginTop: "16px" }}>Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Enter password"
            type="password"
            autoComplete="current-password"
          />
          {passwordError && (
            <div style={{ marginTop: "8px", color: "#b91c1c", fontSize: "13px" }}>
              {passwordError}
            </div>
          )}

          <div style={{ marginTop: "16px", display: "flex", gap: "10px" }}>
            <input
              style={{ width: "18px", marginTop: "4px" }}
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            <span style={{ fontSize: "14px" }}>
              I accept Terms of Use (User Agreement)
            </span>
          </div>

          <div style={{ marginTop: "22px", display: "flex", gap: "10px" }}>
            <button className="primary" type="submit" disabled={!canLogin} style={{ flex: 1 }}>
              Login
            </button>
            <button className="secondary" type="button" style={{ flex: 1 }}>
              Set Password
            </button>
          </div>

          <p style={{ marginTop: "16px", fontSize: "12.5px", color: "#64748b" }}>
            Login is enabled only after you enter a valid <b>@gmail.com</b> email,
            a password, and accept the Terms.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
