import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import TeacherCard from "../components/TeacherCard";
import TrialLessonModal from "../components/TrialLessonModal";
import AuthModal from "../components/AuthModal";
import {
    getTeachers,
    getAllTeachers,
} from "../services/teacherService";
import {
    getFavorites,
    toggleFavorite,
} from "../services/favoritesService";
import "./TeachersPage.css";

function TeachersPage() {
    const { user } = useAuth();

    const [allTeachers, setAllTeachers] = useState([]);
    const [lastKey, setLastKey] = useState(null);

    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [filterLoading, setFilterLoading] = useState(false);
    const [allTeachersLoaded, setAllTeachersLoaded] = useState(false);

    const [favorites, setFavorites] = useState(() => getFavorites());

    const [selectedLanguage, setSelectedLanguage] = useState("");
    const [selectedLevel, setSelectedLevel] = useState("");
    const [selectedPrice, setSelectedPrice] = useState("");

    const [selectedTeacher, setSelectedTeacher] = useState(null);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    useEffect(() => {
        async function fetchTeachers() {
            try {
                const data = await getTeachers();

                setAllTeachers(data.teachers);
                setLastKey(data.lastKey);
            } catch (error) {
                console.error("Failed to load teachers:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchTeachers();
    }, []);

    useEffect(() => {
        setFavorites(getFavorites());
    }, [user]);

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

    async function handleFilterChange(setFilter, value) {
        setFilter(value);

        if (allTeachersLoaded) return;

        setFilterLoading(true);

        try {
            const data = await getAllTeachers();

            setAllTeachers(data);
            setAllTeachersLoaded(true);
            setLastKey(null);
        } catch (error) {
            console.error("Failed to load teachers for filtering:", error);
        } finally {
            setFilterLoading(false);
        }
    }

    async function handleLoadMore() {
        if (lastKey === null || loadingMore || filterLoading) return;

        setLoadingMore(true);

        try {
            const data = await getTeachers(lastKey);

            setAllTeachers((prev) => [
                ...prev,
                ...data.teachers,
            ]);

            setLastKey(data.lastKey);
        } catch (error) {
            console.error("Failed to load more teachers:", error);
        } finally {
            setLoadingMore(false);
        }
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

            {filterLoading && <p>Loading teachers...</p>}

            {loading && <p>Loading teachers...</p>}

            {!loading && allTeachers.length === 0 && (
                <p>No teachers found.</p>
            )}

            {!loading &&
                !filterLoading &&
                filteredTeachers.length === 0 &&
                allTeachers.length > 0 && (
                    <p className="no-teachers-message">
                        No teachers match your filters.
                    </p>
                )}

            <section className="teachers-list">
                {filteredTeachers.map((teacher) => (
                    <TeacherCard
                        key={teacher.id}
                        teacher={teacher}
                        isFavorite={favorites.includes(teacher.id)}
                        onFavorite={() => handleFavorite(teacher.id)}
                        onBookTrial={() => handleBookTrial(teacher)}
                    />
                ))}
            </section>

            {lastKey !== null && !loading && !filterLoading && (
                <button
                    type="button"
                    className="load-more-button"
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                >
                    {loadingMore ? "Loading..." : "Load more"}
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