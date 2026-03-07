import Review from "../models/Review.js";


export const addReview = async (req, res) => {

    try {

        const { rating, comment, course } = req.body;

        const review = await Review.create({
            rating,
            comment,
            course,
            student: req.user.id
        });

        res.status(201).json(review);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};

export const getCourseReviews = async (req, res) => {

    try {

        const reviews = await Review.find({
            course: req.params.courseId
        }).populate("student", "name");

        res.json(reviews);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }

};