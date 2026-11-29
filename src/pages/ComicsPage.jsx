import { useEffect, useState } from "react";
import api from "../services/api";
import CardList from "../components/CardList";
import Pagination from "../components/Pagination";

const ComicsPage = ({ user, onUserUpdate, onLoginRequired }) => {
  const [comics, setComics] = useState([]);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadComics = async () => {
      setLoading(true);
      setError("");

      try {
        const params = { page, limit: 100, orderBy: "title" };

        if (search) params.title = search;

        const response = await api.get("/comics", { params });

        const results = [...(response.data.results || [])];

        results.sort((first, second) =>
          (first.title || "").localeCompare(second.title || ""),
        );

        setComics(results);
        setTotal(response.data.count || 0);
      } catch {
        setError("Could not load comics. Check that the backend is running.");
      } finally {
        setLoading(false);
      }
    };

    loadComics();
  }, [page, search]);

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Explore the Marvel universe</p>
          <h1>Comics</h1>
        </div>

        <form className="search-form" onSubmit={handleSearch}>
          <label htmlFor="comic-search">Search comics</label>
          <input
            id="comic-search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search comics..."
          />
          <button className="button button-dark">Search</button>
        </form>
      </div>

      {loading && <p className="message">Loading...</p>}
      {error && <p className="message error-message">{error}</p>}

      {!loading && !error && (
        <>
          <CardList
            items={comics}
            type="comics"
            user={user}
            onUserUpdate={onUserUpdate}
            onLoginRequired={onLoginRequired}
          />

          <Pagination page={page} total={total} onPageChange={setPage} />
        </>
      )}
    </section>
  );
};

export default ComicsPage;
