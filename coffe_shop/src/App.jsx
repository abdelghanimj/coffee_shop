
import React, { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  Navigate
} from 'react-router-dom';

import HomePage from './homePage';
import Login from './Login';
import Admin from './Admin';

function AppContent() {
  const [adminAuth, setAdminAuth] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (credentials) => {
    setAdminAuth(credentials);
    navigate('/admin');
  };

  const handleLogout = () => {
    setAdminAuth(null);
    navigate('/');
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/login"
        element={<Login onLogin={handleLogin} />}
      />

      <Route
        path="/admin"
        element={
          adminAuth ? (
            <>
              <div className="flex justify-between p-4">
                <button onClick={() => navigate('/')}>
                  Back to Home
                </button>

                <button onClick={handleLogout}>
                  Logout
                </button>
              </div>

              <Admin auth={adminAuth} />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
