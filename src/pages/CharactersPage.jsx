import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import CardList from "../components/CardList";
import Pagination from "../components/Pagination";

const CharactersPage = ({ user, onUserUpdate, onLoginRequired }) => {
  const navigate = useNavigate();

  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCharacters = async () => {
      setLoading(true);
      setError("");

      try {
        const params = { page, limit: 100 };

        if (search) params.name = search;

        const response = await api.get("/characters", { params });

        setCharacters(response.data.results || []);
        setTotal(response.data.count || 0);
      } catch (error) {
        console.error("Erreur chargement personnages :", error);
        setError("Could not load characters.");
      } finally {
        setLoading(false);
      }
    };

    loadCharacters();
  }, [page, search]);

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const openCharacter = (character) => {
    const characterId = character._id || character.id;
    navigate(`/characters/${characterId}`);
  };

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Explore the Marvel universe</p>
          <h1>Marvel Characters</h1>
        </div>

        <form className="search-form" onSubmit={handleSearch}>
          <label htmlFor="character-search">Search characters</label>
          <input
            id="character-search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search characters..."
          />
          <button className="button button-dark">Search</button>
        </form>
      </div>

      {loading && <p className="message">Loading...</p>}
      {error && <p className="message error-message">{error}</p>}

      {!loading && !error && (
        <>
          <CardList
            items={characters}
            type="characters"
            user={user}
            onUserUpdate={onUserUpdate}
            onLoginRequired={onLoginRequired}
            onItemClick={openCharacter}
          />

          <Pagination page={page} total={total} onPageChange={setPage} />
        </>
      )}
    </section>
  );
};

export default CharactersPage;
