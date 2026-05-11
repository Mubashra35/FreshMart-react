import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

export default function Signup() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    setAlertMsg("");

    if (
      fullname.trim() === "" ||
      email.trim() === "" ||
      phone.trim() === "" ||
      address.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === "" ||
      role === ""
    ) {
      setAlertMsg("⚠️ Please fill in all fields before signing up.");
      setAlertType("error");
      return;
    }

    if (password !== confirmPassword) {
      setAlertMsg("⚠️ Passwords do not match. Please try again.");
      setAlertType("error");
      return;
    }

    if (password.length < 6) {
      setAlertMsg("⚠️ Password must be at least 6 characters long.");
      setAlertType("error");
      return;
    }

    setAlertMsg("✅ Account created successfully! Redirecting to login...");
    setAlertType("success");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <>
      <Navbar />

      <main className="page">
        <section className="form-container">

          <div className="section-title">
            <h2>🌿 Create Account</h2>
            <p>Join FreshMart today and enjoy fresh groceries delivered to your door.</p>
          </div>

          {alertMsg && (
            <div className={`alert alert-${alertType}`}>{alertMsg}</div>
          )}

          <div>
            <div>
              <label htmlFor="fullname">Full Name</label>
              <input
                type="text"
                id="fullname"
                placeholder="Enter your full name"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
              />
            </div>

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
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                placeholder="+92 300 1234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="address">Delivery Address</label>
              <input
                type="text"
                id="address"
                placeholder="Enter your delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="confirm-password">Confirm Password</label>
              <input
                type="password"
                id="confirm-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="role">Register As</label>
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
              <button className="lg-button" onClick={handleSignup}>
                Create My Account
              </button>
            </div>

            <div>
              <p>
                Already have an account?{" "}
                <a href="/login" className="link-button">Login here</a>
              </p>
            </div>
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}