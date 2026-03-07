function LessonList({ lessons }) {

    return (

        <div>

            <h3>Lessons</h3>

            <ul>

                {lessons?.map((lesson) => (
                    <li key={lesson._id}>
                        {lesson.title}
                    </li>
                ))}

            </ul>

        </div>

    )

}

export default LessonList;