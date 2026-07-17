export default function ReviewsItem({ author, content }) {
  return (
    <li>
      <h4>{author}</h4>
      <p>{content}</p>
    </li>
  );
}
