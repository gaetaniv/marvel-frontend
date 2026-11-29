import { useNavigate } from "react-router-dom";
import logo from "../assets/logo_marvel.png";

const NavBar = ({ user, onLogout, onShowFavorites }) => {
  const navigate = useNavigate();

  return (
    <header className="site-header">
      <button
        type="button"
        className="logo-button"
        onClick={() => navigate("/characters")}
        aria-label="Go to characters"
      >
        <img src={logo} alt="Logo Marvel" />
      </button>

      <nav aria-label="Main navigation">
        <button type="button" onClick={() => navigate("/characters")}>
          Characters
        </button>

        <button type="button" onClick={() => navigate("/comics")}>
          Comics
        </button>

        <button type="button" onClick={onShowFavorites}>
          Favorites
        </button>
      </nav>

      <div className="account-nav">
        {user ? (
          <>
            <span>{user.username}</span>
            <button type="button" className="text-button" onClick={onLogout}>
              Log out
            </button>
          </>
        ) : (
          <button
            type="button"
            className="text-button"
            onClick={() => navigate("/login")}
          >
            Log in
          </button>
        )}
      </div>
    </header>
  );
};

export default NavBar;
