import Media from "./Media";
import FavoriteButton from "./FavoriteButton";

const CardList = ({ items, type, user, onUserUpdate, onItemClick }) => {
  if (!items || items.length === 0) {
    return <p className="message">No items to display.</p>;
  }

  return (
    <div className="cards">
      {items.map((item, index) => (
        <article
          className="content-card"
          key={index}
          onClick={() => onItemClick?.(item)}
        >
          <Media item={item} />

          <div className="card-body">
            <h2>{item.name || item.title || "Untitled"}</h2>
            <p>{item.description || "No description available."}</p>

            {user && (
              <FavoriteButton
                item={item}
                type={type}
                user={user}
                onUserUpdate={onUserUpdate}
              />
            )}
          </div>
        </article>
      ))}
    </div>
  );
};

export default CardList;
