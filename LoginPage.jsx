import { useState } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import { motion } from "framer-motion";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔐 LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful ✅");
      console.log(user.user);
    } catch (error) {
      alert(error.message);
    }

    setLoading(false);
  };

  // 🔁 FORGOT PASSWORD
  const handleForgotPassword = async () => {
    if (!email) {
      alert("Enter email first");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Reset email sent 📩");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={styles.card}
      >
        <h2 style={{ marginBottom: "20px" }}>🚀 AR Login</h2>

        <form onSubmit={handleLogin}>
          {/* EMAIL */}
          <motion.input
            whileFocus={{ scale: 1.05 }}
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          {/* PASSWORD */}
          <div style={{ position: "relative" }}>
            <motion.input
              whileFocus={{ scale: 1.05 }}
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={styles.eye}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            style={styles.button}
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>
        </form>

        {/* FORGOT PASSWORD */}
        <p style={styles.link} onClick={handleForgotPassword}>
          Forgot Password?
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;

// 🎨 STYLES
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #0f172a, #1e3a8a, #9333ea)",
  },
  card: {
    padding: "40px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    textAlign: "center",
    color: "white",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  },
  input: {
    display: "block",
    width: "260px",
    padding: "12px",
    margin: "12px auto",
    borderRadius: "10px",
    border: "none",
    outline: "none",
  },
  button: {
    padding: "12px 25px",
    marginTop: "10px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#6366f1",
    color: "white",
    fontWeight: "bold",
  },
  link: {
    marginTop: "15px",
    cursor: "pointer",
    color: "#38bdf8",
  },
  eye: {
    position: "absolute",
    right: "20px",
    top: "15px",
    cursor: "pointer",
  },
};