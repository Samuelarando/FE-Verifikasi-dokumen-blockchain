import axios from 'axios';
import '../css/verify.css'; 
import { useState } from "react";

export default function VerifyDocument() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    
    setFile(e.target.files[0]);
    setMessage('');
  };

  const handleVerify = async () => {
    const API_URL = import.meta.env.VITE_API_URL
    if (!file) {
      setMessage('Silakan pilih file terlebih dahulu.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(`${API_URL}/verify`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      const { valid, message: resultMessage } = response.data;
      setMessage(resultMessage);
    } catch (error) {
      setMessage('Terjadi kesalahan saat verifikasi.');
      console.error(error);
    }
  };

  return (
    <div className="verify-container">
      <h2>Verifikasi Dokumen</h2>

      <input type="file" onChange={handleFileChange} accept=".pdf,.jpg,.png,.docx" />

      <button onClick={handleVerify}>Verifikasi</button>

      {message && <div className="verify-message">{message}</div>}
    </div>
  );
}
