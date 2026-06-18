import { useState } from "react";
import axios from "axios";
import '../css/register.css';

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    const API_URL = import.meta.env.VITE_API_URL;
    e.preventDefault();

    try {
      const res = await axios.post(`${API_URL}/auth/register`, {
        name,
        email,
        password,
      });

      alert(res.data.message); 
      window.location.href = "/login"; 
    } catch (error) {
      alert(
        error.response?.data?.message || "Terjadi kesalahan saat registrasi"
      );
    }
  };

  return (
    <div className="register-container">
      <h2>Form Registrasi</h2>
      <form onSubmit={handleRegister}>
        <label>Nama</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">Daftar</button>
      </form>
    </div>
  );
};

export default Register;
