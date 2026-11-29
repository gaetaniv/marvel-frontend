import api from "../services/api";

const FavoriteButton = ({
  item,
  type,
  user,
  onUserUpdate,
  onLoginRequired,
}) => {
  const favoriteIds = (
    user?.[
      type === "characters" ? "favoriteCharacterIds" : "favoriteComicIds"
    ] || []
  ).map(String);
  const isFavorite = favoriteIds.includes(item._id);

  const toggleFavorite = async (event) => {
    event.stopPropagation();

    if (!user) {
      onLoginRequired?.();
      return;
    }

    try {
      const url = `/user/favorites/${type === "characters" ? "characters" : "comics"}/${item._id}`;
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const response = isFavorite
        ? await api.delete(url, config)
        : await api.post(url, {}, config);

      onUserUpdate({ ...user, ...response.data });
    } catch {
      window.alert("Could not update favorites.");
    }
  };

  return (
    <button type="button" className="favorite-button" onClick={toggleFavorite}>
      {isFavorite ? "★ Remove favorite" : "☆ Add to favorites"}
    </button>
  );
};

export default FavoriteButton;
