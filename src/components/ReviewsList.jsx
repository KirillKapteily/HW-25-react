import ReviewsItem from "./ReviewsItem";

export default function ReviewsList({ reviews }) {
    if (reviews.length === 0) {
    return <h1>We don't have reviews for this movie</h1>
    console.log("returned");
    
}
  return (
    <ul>
      {reviews.map((review) => (
        <ReviewsItem
          id={review.id}
          author={review.author}
          content={review.content}
        />
      ))}
    </ul>
  );
}
