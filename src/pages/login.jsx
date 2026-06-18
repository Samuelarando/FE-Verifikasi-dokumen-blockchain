import axios from 'axios';
import '../css/login.css';
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    const API_URL = import.meta.env.VITE_API_URL;
    e.preventDefault();

    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        password
      });

      // Simpan status login
      localStorage.setItem("isLoggedIn", "true");
      alert("Login berhasil!");
      window.location.href = "/upload";
    } catch (err) {
      console.error(err);
      setError("Email atau password salah.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login Pengguna</h2>
      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          placeholder="Masukkan email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Masukkan password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Masuk</button>
        {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
      </form>

      <p style={{ marginTop: "10px", textAlign: "center" }}>
        Belum punya akun? <a href="/register">Daftar di sini</a>
      </p>
    </div>
  );
};

export default Login;
