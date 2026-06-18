import { useState } from 'react';
import axios from 'axios';
import '../css/Upload.css';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult('');
  };

  const handleUpload = async () => {
    const API_URL = import.meta.env.Vite_API_URL;
    if (!file) {
      alert('Silakan pilih file terlebih dahulu.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await axios.post(`${API_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setResult(`✅ Dokumen berhasil diunggah. Hash: ${res.data.sha256}`);
    } catch (error) {
      console.error('Gagal mengunggah dokumen:', error);
      setResult('❌ Gagal mengunggah dokumen.');
    }
  };

  return (
    <div className="container-upload">
      <h2>Daftarkan Dokumen</h2>

      <input type="file" accept=".pdf,.png,.jpg,.doc,.docx" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload Dokumen</button>

      {result && <div className="result-box">{result}</div>}
    </div>
  );
}
