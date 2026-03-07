import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({

    title: String,

    description: String,

    category: String,

    thumbnail: String,


    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    lessons: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lesson"
        }
    ]

}, { timestamps: true })

export default mongoose.model("Course",courseSchema)