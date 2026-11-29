const Media = ({ item }) => {
  let image = "";

  if (item.thumbnail?.path) {
    image = `${item.thumbnail.path}.${item.thumbnail.extension || "jpg"}`;
  }

  return (
    <img className="card-image" src={image} alt={item.name || item.title} />
  );
};

export default Media;
