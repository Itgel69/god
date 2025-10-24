import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Auth from "./Components/auth";
import PrimarySearchAppBar from "./Components/Appbar";
import ResponsiveGrid from "./Components/Grid";
import Profile from "./Components/Profile";

function AppContent({ darkMode, setDarkMode }) {
  const [userId, setUserId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUserId = localStorage.getItem("userId");
    if (token && storedUserId) {
      console.log("Restoring session with userId:", storedUserId);
      setUserId(storedUserId);
      navigate("/grid");
    }
  }, [navigate]);

  const handleLogin = (userId) => {
    console.log("Login success, setting userId:", userId);
    setUserId(userId);
    localStorage.setItem("userId", userId);
    navigate("/grid");
  };

  const handleLogout = () => {
    console.log("Logging out");
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setUserId(null);
    setSearchQuery("");
    navigate("/login");
  };

  const handleSearch = (query) => {
    console.log("Search query received in App.js:", query);
    setSearchQuery(query);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={<Auth onLogin={handleLogin} />}
      />
      <Route
        path="/grid"
        element={
          userId ? (
            <>
              <PrimarySearchAppBar onLogout={handleLogout} onSearch={handleSearch} onToggleDarkMode={toggleDarkMode} darkMode={darkMode} />
              <ResponsiveGrid userId={userId} searchQuery={searchQuery} darkMode={darkMode} />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/profile"
        element={
          userId ? (
            <>
              <PrimarySearchAppBar onLogout={handleLogout} onSearch={handleSearch} onToggleDarkMode={toggleDarkMode} darkMode={darkMode} />
              <Profile userId={userId} darkMode={darkMode} />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppContent darkMode={darkMode} setDarkMode={setDarkMode} />
      </BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
    </ThemeProvider>
  );
}

export default App;