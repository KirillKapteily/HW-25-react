import CastItem from "./CastItem";

export default function CastList({ cast }) {

  return (
    <ul>
      {cast?.map((actor) => (
        <CastItem
          id={actor.id}
          name={actor.name}
          character={actor.character}
          profile_path={actor.profile_path}
        />
      ))}
    </ul>
  );
}
