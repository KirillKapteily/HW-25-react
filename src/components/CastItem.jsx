export default function CastItem({ cast_id, name, character, profile_path }) {
  return (
    <li>
      <img src={`https://image.tmdb.org/t/p/w200${profile_path}`} alt={name} />
      <p>{name}</p>
      <p>Character: {character}</p>
    </li>
  );
}
