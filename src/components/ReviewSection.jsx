import { useEffect, useState } from "react";
import API from "../services/api";

function ReviewSection({ courseId }) {

    const [reviews, setReviews] = useState([]);

    useEffect(() => {

        API.get(`/reviews/${courseId}`)
            .then(res => setReviews(res.data));

    }, [courseId]);

    return (

        <div>

            <h3>Reviews</h3>

            {reviews.map((review) => (
                <div key={review._id}>

                    <p>{review.student?.name}</p>
                    <p>Rating: {review.rating}</p>
                    <p>{review.comment}</p>

                </div>
            ))}

        </div>

    )

}

export default ReviewSection;