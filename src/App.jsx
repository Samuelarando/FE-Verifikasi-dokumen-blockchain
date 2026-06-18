import './App.css'
import Navigation from './Component/Navigation '
import Home from './pages/Home.JSX'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Upload from './pages/Upload';
import VerifyDocument from './pages/Verifikasi';
import Login from './pages/login';
import Register from './pages/register';
import PrivateRoute from './Component/privateRoute';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

       
        <Route path="/upload" element={
          <PrivateRoute>
            <Upload />
          </PrivateRoute>
        } />

        <Route path="/verify" element={
          <PrivateRoute>
            <VerifyDocument />
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}
export default App;
