import { useEffect, useState } from "react";
import api from "../services/api";
import CardList from "../components/CardList";

const FavoritesPage = ({ user, onUserUpdate }) => {
  const [characters, setCharacters] = useState([]);
  const [comics, setComics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFavorites = async () => {
      setLoading(true);
      setError("");

      const loadedCharacters = [];
      const loadedComics = [];
      let hadError = false;

      for (const id of user?.favoriteCharacterIds || []) {
        try {
          const response = await api.get(`/character/${id}`);
          loadedCharacters.push(response.data);
        } catch {
          hadError = true;
        }
      }

      for (const id of user?.favoriteComicIds || []) {
        try {
          const response = await api.get(`/comic/${id}`);
          loadedComics.push(response.data);
        } catch {
          hadError = true;
        }
      }

      setCharacters(loadedCharacters);
      setComics(loadedComics);

      if (hadError) {
        setError("Some favorites could not be loaded.");
      }

      setLoading(false);
    };

    loadFavorites();
  }, [user]);

  return (
    <section>
      <p className="eyebrow">Your collection</p>
      <h1>Favorites</h1>

      {loading ? (
        <p className="message">Loading your favorites...</p>
      ) : (
        <>
          {error && <p className="message error-message">{error}</p>}

          <h2 className="section-title">Characters</h2>
          <CardList
            items={characters}
            type="characters"
            user={user}
            onUserUpdate={onUserUpdate}
          />

          <h2 className="section-title">Comics</h2>
          <CardList
            items={comics}
            type="comics"
            user={user}
            onUserUpdate={onUserUpdate}
          />
        </>
      )}
    </section>
  );
};

export default FavoritesPage;
