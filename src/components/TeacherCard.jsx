
import { useState } from "react";
import "./TeacherCard.css";

function TeacherCard({
    teacher,
    isFavorite = false,
    onFavorite,
    onBookTrial,
}) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <article className={`teacher-card ${isExpanded ? "expanded" : ""}`}>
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
                        aria-label={
                            isFavorite
                                ? "Remove from favorites"
                                : "Add to favorites"
                        }
                        aria-pressed={isFavorite}
                    >
                        {isFavorite ? "♥" : "♡"}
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
                        <strong>Conditions:</strong>{" "}
                        {teacher.conditions?.join(" ")}
                    </p>
                </div>

                {isExpanded && (
                    <div className="teacher-expanded">
                        <p className="teacher-experience">
                            {teacher.experience}
                        </p>

                        <div className="teacher-reviews">
                            {teacher.reviews?.map((review, index) => (
                                <div className="review-item" key={index}>
                                    <strong>{review.reviewer_name}</strong>
                                    <span>⭐ {review.reviewer_rating}</span>
                                    <p>{review.comment}</p>
                                </div>
                            ))}

                            {(!teacher.reviews ||
                                teacher.reviews.length === 0) && (
                                    <p>No reviews yet.</p>
                                )}
                        </div>
                    </div>
                )}

                <button
                    type="button"
                    className="read-more-button"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    aria-expanded={isExpanded}
                >
                    {isExpanded ? "Read less" : "Read more"}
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
