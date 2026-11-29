import { useState } from "react";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Cookie from "js-cookie";

import NavBar from "./components/NavBar";
import CharactersPage from "./pages/CharactersPage";
import ComicsPage from "./pages/ComicsPage";
import CharacterDetailPage from "./pages/CharacterDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import AuthPage from "./pages/AuthPage";

const readUser = () => {
  try {
    const savedUser = Cookie.get("user");
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

const AppContent = () => {
  const [user, setUser] = useState(readUser);
  const navigate = useNavigate();
  const location = useLocation();

  const saveUser = (newUser) => {
    Cookie.set("user", JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    Cookie.remove("user");
    setUser(null);
    navigate("/characters");
  };

  const showFavorites = () => {
    if (user) {
      navigate("/favorites");
    } else {
      navigate("/login", { state: { from: "/favorites" } });
    }
  };

  const requireLogin = () => {
    navigate("/login", { state: { from: location.pathname } });
  };

  const handleLogin = (newUser) => {
    saveUser(newUser);
    navigate(location.state?.from || "/characters", { replace: true });
  };

  return (
    <>
      <NavBar user={user} onLogout={logout} onShowFavorites={showFavorites} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/characters" replace />} />
          <Route
            path="/characters"
            element={
              <CharactersPage
                user={user}
                onUserUpdate={saveUser}
                onLoginRequired={requireLogin}
              />
            }
          />
          <Route
            path="/comics"
            element={
              <ComicsPage
                user={user}
                onUserUpdate={saveUser}
                onLoginRequired={requireLogin}
              />
            }
          />
          <Route
            path="/characters/:characterId"
            element={
              <CharacterDetailPage
                user={user}
                onUserUpdate={saveUser}
                onLoginRequired={requireLogin}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              user ? (
                <FavoritesPage user={user} onUserUpdate={saveUser} />
              ) : (
                <Navigate to="/login" state={{ from: "/favorites" }} replace />
              )
            }
          />
          <Route
            path="/login"
            element={<AuthPage mode="login" onLogin={handleLogin} />}
          />
          <Route
            path="/signup"
            element={<AuthPage mode="signup" onLogin={handleLogin} />}
          />
          <Route path="*" element={<Navigate to="/characters" replace />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
