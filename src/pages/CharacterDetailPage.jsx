import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import Media from "../components/Media";
import CardList from "../components/CardList";
import FavoriteButton from "../components/FavoriteButton";

const getComic = (data) => {
  if (Array.isArray(data)) return data[0] || null;
  if (Array.isArray(data?.results)) return data.results[0] || null;
  if (Array.isArray(data?.data?.results)) return data.data.results[0] || null;
  return data || null;
};

const CharacterDetailPage = ({ user, onUserUpdate, onLoginRequired }) => {
  const location = useLocation();
  const match = location.pathname.match(/^\/characters\/([^/]+)$/);
  const characterId = match ? match[1] : null;

  const [character, setCharacter] = useState(null);
  const [comics, setComics] = useState([]);
  const [error, setError] = useState("");
  const [comicError, setComicError] = useState("");
  const [comicsLoading, setComicsLoading] = useState(true);

  useEffect(() => {
    const loadCharacter = async () => {
      setCharacter(null);
      setComics([]);
      setError("");
      setComicError("");
      setComicsLoading(true);

      try {
        const response = await api.get(`/character/${characterId}`);
        const characterData = response.data;

        if (!characterData) {
          setError("Character not found.");
          return;
        }

        setCharacter(characterData);

        const loadedComics = [];
        let hadComicError = false;

        for (const comicId of characterData.comics || []) {
          try {
            const comicResponse = await api.get(`/comic/${comicId}`);
            const comic = getComic(comicResponse.data);

            if (comic) loadedComics.push(comic);
          } catch {
            hadComicError = true;
          }
        }

        setComics(loadedComics);

        if (hadComicError) {
          setComicError("Some related comics could not be loaded.");
        }
      } catch {
        setError("Could not load this character.");
      } finally {
        setComicsLoading(false);
      }
    };

    if (characterId) loadCharacter();
  }, [characterId]);

  if (error) {
    return <p className="message error-message">{error}</p>;
  }

  if (!character) {
    return <p className="message">Loading...</p>;
  }

  return (
    <section>
      <div className="detail-heading">
        <Media item={character} />

        <div>
          <p className="eyebrow">Character</p>
          <h1>{character.name || "Untitled"}</h1>
          <p>{character.description || "No description available."}</p>

          <FavoriteButton
            item={character}
            type="characters"
            user={user}
            onUserUpdate={onUserUpdate}
            onLoginRequired={onLoginRequired}
          />
        </div>
      </div>

      <h2 className="section-title">Related comics</h2>

      {comicsLoading ? (
        <p className="message">Loading comics...</p>
      ) : (
        <>
          {comicError && <p className="message error-message">{comicError}</p>}
          <CardList items={comics} type="comics" />
        </>
      )}
    </section>
  );
};

export default CharacterDetailPage;
