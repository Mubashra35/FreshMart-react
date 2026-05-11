import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    setAlertMsg("");

    if (email.trim() === "" || password.trim() === "" || role === "") {
      setAlertMsg("⚠️ Please fill in all fields before logging in.");
      setAlertType("error");
      return;
    }

    setAlertMsg("✅ Login successful! Redirecting...");
    setAlertType("success");

    setTimeout(() => {
      if (role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    }, 1500);
  };

  return (
    <>
      <Navbar />

      <main className="page">
        <section className="form-container">

          <div className="section-title">
            <h2>🛒 Welcome Back!</h2>
            <p>Login to your FreshMart account to continue shopping fresh.</p>
          </div>

          {alertMsg && (
            <div className={`alert alert-${alertType}`}>{alertMsg}</div>
          )}

          <div>
            <div>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="role">Login As</label>
              <div className="select-container">
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="">-- Select Role --</option>
                  <option value="customer">Customer</option>
                  <option value="admin">Admin / Manager</option>
                </select>
              </div>
            </div>

            <div>
              <button className="lg-button" onClick={handleLogin}>
                Login to FreshMart
              </button>
            </div>

            <div>
              <p>
                Don't have an account?{" "}
                <a href="/signup" className="link-button">Sign Up here</a>
              </p>
            </div>
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}