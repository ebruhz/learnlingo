import "./TeacherCard.css";

function TeacherCard({
    teacher,
    isFavorite = false,
    onFavorite,
    onReadMore,
    onBookTrial,
}) {
    return (
        <article className="teacher-card">
            <div className="teacher-avatar">
                <img
                    src={teacher.avatar_url}
                    alt={`${teacher.name} ${teacher.surname}`}
                />
            </div>

            <div className="teacher-content">
                <div className="teacher-header">
                    <div className="teacher-heading">
                        <span className="teacher-label">Languages</span>
                        <h2>
                            {teacher.name} {teacher.surname}
                        </h2>
                    </div>

                    <div className="teacher-info">
                        <span>Lessons online</span>
                        <span>Lessons done: {teacher.lessons_done}</span>
                        <span>⭐ Rating: {teacher.rating}</span>
                        <span>Price / 1 hour: ${teacher.price_per_hour}</span>
                    </div>

                    <button
                        type="button"
                        className={`favorite-button ${isFavorite ? "active" : ""}`}
                        onClick={onFavorite}
                        aria-label="Add to favorites"
                    >
                        ♡
                    </button>
                </div>

                <div className="teacher-details">
                    <p>
                        <strong>Speaks:</strong>{" "}
                        {teacher.languages?.join(", ")}
                    </p>

                    <p>
                        <strong>Lesson Info:</strong> {teacher.lesson_info}
                    </p>

                    <p>
                        <strong>Conditions:</strong> {teacher.conditions}
                    </p>
                </div>

                <button
                    type="button"
                    className="read-more-button"
                    onClick={onReadMore}
                >
                    Read more
                </button>

                <div className="teacher-levels">
                    {teacher.levels?.map((level) => (
                        <span key={level} className="level-tag">
                            #{level}
                        </span>
                    ))}
                </div>

                <button
                    type="button"
                    className="book-trial-button"
                    onClick={onBookTrial}
                >
                    Book trial lesson
                </button>
            </div>
        </article>
    );
}

export default TeacherCard;