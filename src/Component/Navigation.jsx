import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import '../css/navigation.css';

export default function Navigation() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  
  useEffect(() => {
    const status = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(status);
  }, []);

 
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    alert("Berhasil logout!");
    navigate("/login");
  };

  return (
    <nav className="navigasi">
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/upload">Upload</Link></li>
        <li><Link to="/verify">Verifikasi</Link></li>

        {/* Jika belum login, tampilkan Login */}
        {!isLoggedIn && <li><Link to="/login">Login</Link></li>}
      </ul>

      {/* Jika sudah login, tampilkan tombol Logout */}
      {isLoggedIn && (
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      )}
    </nav>
  );
}
