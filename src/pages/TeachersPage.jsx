import { useEffect, useState } from "react";
import TeacherCard from "../components/TeacherCard";
import TrialLessonModal from "../components/TrialLessonModal";
import { getAllTeachers } from "../services/teacherService";
import {
    getFavorites,
    toggleFavorite,
} from "../services/favoritesService";
import "./TeachersPage.css";
import { useAuth } from "../context/AuthContext";
import AuthModal from "../components/AuthModal";

function TeachersPage() {
    const [allTeachers, setAllTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [favorites, setFavorites] = useState(() => getFavorites());
    const [visibleCount, setVisibleCount] = useState(4);

    const [selectedLanguage, setSelectedLanguage] = useState("");
    const [selectedLevel, setSelectedLevel] = useState("");
    const [selectedPrice, setSelectedPrice] = useState("");
    const [selectedTeacher, setSelectedTeacher] = useState(null);
    const { user } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    useEffect(() => {
        async function fetchTeachers() {
            try {
                const data = await getAllTeachers();
                setAllTeachers(data);
            } catch (error) {
                console.error("Failed to load teachers:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchTeachers();
    }, []);

    const languages = [
        ...new Set(
            allTeachers.flatMap((teacher) => teacher.languages || [])
        ),
    ];

    const levels = [
        ...new Set(
            allTeachers.flatMap((teacher) => teacher.levels || [])
        ),
    ];

    const filteredTeachers = allTeachers.filter((teacher) => {
        const matchesLanguage =
            !selectedLanguage ||
            teacher.languages.includes(selectedLanguage);

        const matchesLevel =
            !selectedLevel ||
            teacher.levels.includes(selectedLevel);

        const matchesPrice =
            !selectedPrice ||
            teacher.price_per_hour <= Number(selectedPrice);

        return matchesLanguage && matchesLevel && matchesPrice;
    });

    const visibleTeachers = filteredTeachers.slice(0, visibleCount);

    function handleFilterChange(setFilter, value) {
        setFilter(value);
        setVisibleCount(4);
    }

    function handleFavorite(teacherId) {
        if (!user) {
            setIsAuthModalOpen(true);
            return;
        }

        const updatedFavorites = toggleFavorite(teacherId);

        if (updatedFavorites !== null) {
            setFavorites(updatedFavorites);
        }
    }

    function handleBookTrial(teacher) {
        setSelectedTeacher(teacher);
    }

    return (
        <main className="teachers-page">
            <h1>Teachers</h1>

            <div className="teachers-filters">
                <label>
                    <span>Languages</span>
                    <select
                        value={selectedLanguage}
                        onChange={(e) =>
                            handleFilterChange(
                                setSelectedLanguage,
                                e.target.value
                            )
                        }
                    >
                        <option value="">All languages</option>
                        {languages.map((language) => (
                            <option key={language} value={language}>
                                {language}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    <span>Level of knowledge</span>
                    <select
                        value={selectedLevel}
                        onChange={(e) =>
                            handleFilterChange(
                                setSelectedLevel,
                                e.target.value
                            )
                        }
                    >
                        <option value="">All levels</option>
                        {levels.map((level) => (
                            <option key={level} value={level}>
                                {level}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    <span>Price</span>
                    <select
                        value={selectedPrice}
                        onChange={(e) =>
                            handleFilterChange(
                                setSelectedPrice,
                                e.target.value
                            )
                        }
                    >
                        <option value="">Any price</option>
                        <option value="10">Up to $10</option>
                        <option value="20">Up to $20</option>
                        <option value="30">Up to $30</option>
                        <option value="40">Up to $40</option>
                        <option value="50">Up to $50</option>
                    </select>
                </label>
            </div>

            {loading && <p>Loading teachers...</p>}

            {!loading && allTeachers.length === 0 && (
                <p>No teachers found.</p>
            )}

            {!loading && filteredTeachers.length === 0 && allTeachers.length > 0 && (
                <p className="no-teachers-message">
                    No teachers match your filters.
                </p>
            )}

            <section className="teachers-list">
                {visibleTeachers.map((teacher) => (
                    <TeacherCard
                        key={teacher.id}
                        teacher={teacher}
                        isFavorite={favorites.includes(teacher.id)}
                        onFavorite={() => handleFavorite(teacher.id)}
                        onBookTrial={() => handleBookTrial(teacher)}
                    />
                ))}
            </section>

            {visibleCount < filteredTeachers.length && !loading && (
                <button
                    type="button"
                    className="load-more-button"
                    onClick={() => setVisibleCount((prev) => prev + 4)}
                >
                    Load more
                </button>
            )}

            {selectedTeacher && (
                <TrialLessonModal
                    teacher={selectedTeacher}
                    onClose={() => setSelectedTeacher(null)}
                />
            )}
            {isAuthModalOpen && (
                <AuthModal
                    initialMode="login"
                    onClose={() => setIsAuthModalOpen(false)}
                />
            )}
        </main>
    );
}

export default TeachersPage;